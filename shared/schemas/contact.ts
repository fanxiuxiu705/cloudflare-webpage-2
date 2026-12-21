export interface ContactPayload {
  name: string
  phone: string
  company: string
  projectType: string
  description: string
  website?: string
}

export const PROJECT_TYPE_VALUES = [
  'website',
  'miniprogram',
  'app',
  'software',
  'ai',
  'seo',
  'other'
] as const

const PHONE_PATTERN = /^(1[3-9]\d{9}|0\d{2,3}-?\d{7,8})$/

export function validateContactPayload(input: Partial<ContactPayload>) {
  const errors: Record<string, string> = {}

  const name = String(input.name || '').trim()
  const phone = String(input.phone || '').trim()
  const company = String(input.company || '').trim()
  const projectType = String(input.projectType || '').trim()
  const description = String(input.description || '').trim()
  const website = String(input.website || '').trim()

  if (name.length < 2 || name.length > 30) {
    errors.name = '请填写 2 到 30 个字的联系人姓名。'
  }
  if (!PHONE_PATTERN.test(phone)) {
    errors.phone = '请填写有效的手机号或座机号。'
  }
  if (company.length < 2 || company.length > 80) {
    errors.company = '请填写 2 到 80 个字的企业名称。'
  }
  if (!PROJECT_TYPE_VALUES.includes(projectType as (typeof PROJECT_TYPE_VALUES)[number])) {
    errors.projectType = '请选择项目类型。'
  }
  if (description.length < 10 || description.length > 2000) {
    errors.description = '请用 10 到 2000 字说明需求。'
  }

  return {
    errors,
    value: { name, phone, company, projectType, description, website }
  }
}
