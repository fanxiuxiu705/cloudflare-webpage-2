import { validateContactPayload } from '../../shared/schemas/contact'

const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 5
const hits = new Map<string, number[]>()

function allowRequest(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((time) => now - time < WINDOW_MS)
  if (recent.length >= MAX_REQUESTS) {
    hits.set(ip, recent)
    return false
  }
  recent.push(now)
  hits.set(ip, recent)
  return true
}

export default defineEventHandler(async (event) => {
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  if (!allowRequest(ip)) {
    throw createError({
      statusCode: 429,
      statusMessage: 'Too Many Requests',
      data: { message: '提交过于频繁，请稍后再试。' }
    })
  }

  const body = await readBody(event)
  const result = validateContactPayload(body || {})

  if (result.value.website) {
    return { ok: true, message: '提交成功，我们会尽快联系您。' }
  }

  const firstError = Object.values(result.errors)[0]
  if (firstError) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bad Request',
      data: { message: firstError, errors: result.errors }
    })
  }

  // 钉钉加签：sign = urlEncode(base64(HMAC-SHA256(`${timestamp}\n${secret}`)))
  const config = useRuntimeConfig()
  const webhook = String(config.contactWebhookUrl || '')
  function dingtalkSign(timestamp: number, secret: string) {
    const stringToSign = `${timestamp}\n${secret}`
    const encoder = new TextEncoder()
    return crypto.subtle
      .importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
      .then((key) => crypto.subtle.sign('HMAC', key, encoder.encode(stringToSign)))
      .then((signature) => {
        let binary = ''
        for (const byte of new Uint8Array(signature)) {
          binary += String.fromCharCode(byte)
        }
        return encodeURIComponent(btoa(binary))
      })
  }

  // 优先级 1：转发到 webhook（正式通知通道，支持钉钉加签机器人）
  if (webhook) {
    try {
      const secret = String(config.contactWebhookSecret || '')
      let target = webhook
      if (secret) {
        const timestamp = Date.now()
        const sign = await dingtalkSign(timestamp, secret)
        target += (webhook.includes('?') ? '&' : '?') + `timestamp=${timestamp}&sign=${sign}`
      }

      const lead = result.value
      const lines = [
        '#### 官网新线索',
        '',
        `- **联系人**：${lead.name}`,
        `- **联系电话**：${lead.phone}`,
        `- **企业名称**：${lead.company || '未填写'}`,
        `- **项目类型**：${lead.projectType}`,
        `- **需求描述**：${lead.description}`
      ].join('\n')

      const response = await $fetch<{ errcode?: number; errmsg?: string }>(target, {
        method: 'POST',
        body: {
          msgtype: 'markdown',
          markdown: { title: '官网新线索', text: lines }
        }
      })
      if (response?.errcode !== 0) {
        throw new Error(response?.errmsg || '钉钉返回异常')
      }
    } catch {
      throw createError({
        statusCode: 502,
        statusMessage: 'Bad Gateway',
        data: { message: '通知通道暂时不可用，请稍后重试或改用电话、微信。' }
      })
    }
    return { ok: true, message: '提交成功，我们会尽快联系您。' }
  }

  // 优先级 2：无 webhook 时写入 Cloudflare KV 持久保存，避免需求丢失
  interface KvLike {
    put(key: string, value: string): Promise<void>
  }
  const kv = (event.context.cloudflare?.env as { LEADS_KV?: KvLike } | undefined)?.LEADS_KV
  if (kv) {
    try {
      const lead = {
        ...result.value,
        source: 'xuguang-digital-site',
        receivedAt: new Date().toISOString()
      }
      await kv.put(
        `lead:${Date.now()}:${Math.random().toString(36).slice(2, 8)}`,
        JSON.stringify(lead)
      )
      return { ok: true, message: '提交成功，我们会尽快联系您。' }
    } catch {
      throw createError({
        statusCode: 502,
        statusMessage: 'Bad Gateway',
        data: { message: '记录通道暂时不可用，请改用电话或微信联系。' }
      })
    }
  }

  // 优先级 3：本地开发环境仅打印日志
  if (import.meta.dev) {
    console.info('[contact]', result.value)
    return { ok: true, message: '开发环境已记录需求（尚未配置正式通知通道）。' }
  }

  // 生产环境且既无 webhook 也无 KV：明确告知用户不要静默丢需求
  throw createError({
    statusCode: 503,
    statusMessage: 'Service Unavailable',
    data: { message: '当前在线提交通道尚未配置，请使用电话或微信联系。' }
  })
})
