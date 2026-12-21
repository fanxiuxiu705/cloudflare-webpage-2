<script setup lang="ts">
import contactCopy from '~/content/contact.json'
import { validateContactPayload } from '~~/shared/schemas/contact'

const emit = defineEmits<{ submitted: [] }>()

function readSubmitError(error: unknown) {
  if (!error || typeof error !== 'object') {
    return '提交失败。请稍后重试，或改用电话、微信沟通。'
  }
  const payload =
    'data' in error
      ? (error as { data?: { message?: string; data?: { message?: string } } }).data
      : undefined
  return (
    payload?.data?.message || payload?.message || '提交失败。请稍后重试，或改用电话、微信沟通。'
  )
}

const form = reactive({
  name: '',
  phone: '',
  company: '',
  projectType: '',
  description: '',
  website: ''
})

const errors = ref<Record<string, string>>({})
const submitting = ref(false)
const feedback = ref<{ type: 'success' | 'error'; text: string } | null>(null)

async function onSubmit() {
  feedback.value = null
  const result = validateContactPayload(form)
  errors.value = result.errors
  if (Object.keys(result.errors).length > 0) {
    return
  }

  submitting.value = true
  try {
    const response = await $fetch<{ ok: boolean; message: string }>('/api/contact', {
      method: 'POST',
      body: result.value
    })
    feedback.value = { type: 'success', text: response.message }
    form.name = ''
    form.phone = ''
    form.company = ''
    form.projectType = ''
    form.description = ''
    form.website = ''
    emit('submitted')
  } catch (error: unknown) {
    feedback.value = {
      type: 'error',
      text: readSubmitError(error)
    }
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <form class="space-y-4" novalidate @submit.prevent="onSubmit">
    <div class="hidden" aria-hidden="true">
      <label>
        网站
        <input v-model="form.website" tabindex="-1" autocomplete="off" />
      </label>
    </div>
    <div>
      <label class="mb-1.5 block text-sm font-medium text-ink" for="contact-name">联系人</label>
      <input
        id="contact-name"
        v-model="form.name"
        class="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none ring-brand/30 focus:ring-2"
        autocomplete="name"
      />
      <p v-if="errors.name" class="mt-1 text-sm text-red-600">{{ errors.name }}</p>
    </div>
    <div>
      <label class="mb-1.5 block text-sm font-medium text-ink" for="contact-phone">联系电话</label>
      <input
        id="contact-phone"
        v-model="form.phone"
        class="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none ring-brand/30 focus:ring-2"
        autocomplete="tel"
        inputmode="tel"
      />
      <p v-if="errors.phone" class="mt-1 text-sm text-red-600">{{ errors.phone }}</p>
    </div>
    <div>
      <label class="mb-1.5 block text-sm font-medium text-ink" for="contact-company"
        >企业名称</label
      >
      <input
        id="contact-company"
        v-model="form.company"
        class="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none ring-brand/30 focus:ring-2"
        autocomplete="organization"
      />
      <p v-if="errors.company" class="mt-1 text-sm text-red-600">{{ errors.company }}</p>
    </div>
    <div>
      <label class="mb-1.5 block text-sm font-medium text-ink" for="contact-type">项目类型</label>
      <select
        id="contact-type"
        v-model="form.projectType"
        class="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none ring-brand/30 focus:ring-2"
      >
        <option value="" disabled>请选择</option>
        <option v-for="item in contactCopy.projectTypes" :key="item.value" :value="item.value">
          {{ item.label }}
        </option>
      </select>
      <p v-if="errors.projectType" class="mt-1 text-sm text-red-600">{{ errors.projectType }}</p>
    </div>
    <div>
      <label class="mb-1.5 block text-sm font-medium text-ink" for="contact-description"
        >需求描述</label
      >
      <textarea
        id="contact-description"
        v-model="form.description"
        rows="5"
        class="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm outline-none ring-brand/30 focus:ring-2"
      />
      <p v-if="errors.description" class="mt-1 text-sm text-red-600">{{ errors.description }}</p>
    </div>
    <p class="text-xs leading-relaxed text-muted">
      提交即表示同意以上信息仅用于项目沟通与报价，不会用于营销群发，也不会提供给第三方。
    </p>
    <button
      type="submit"
      class="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:opacity-60"
      :disabled="submitting"
    >
      {{ submitting ? '提交中…' : '提交需求' }}
    </button>
    <p
      v-if="feedback"
      class="text-sm"
      :class="feedback.type === 'success' ? 'text-emerald-700' : 'text-red-600'"
    >
      {{ feedback.text }}
    </p>
  </form>
</template>
