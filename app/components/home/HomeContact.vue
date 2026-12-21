<script setup lang="ts">
import page from '~/content/pages/index.json'
import contactCopy from '~/content/contact.json'

const copy = page.contact
</script>

<template>
  <section class="border-t border-line bg-surface px-6 py-20 md:px-10 md:py-24 lg:px-8">
    <div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div>
        <p class="text-xs font-semibold tracking-[0.25em] text-brand">{{ copy.eyebrow }}</p>
        <h2 class="mt-5 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
          {{ copy.title }}
        </h2>
        <p class="mt-6 max-w-lg text-sm leading-8 text-muted">{{ copy.description }}</p>

        <div class="mt-10 space-y-5">
          <div>
            <p class="text-xs font-semibold tracking-[0.16em] text-muted">{{ copy.areaTitle }}</p>
            <p class="mt-2 text-base font-medium text-ink">{{ contactCopy.area }}</p>
          </div>
          <div>
            <p class="text-xs font-semibold tracking-[0.16em] text-muted">
              {{ copy.businessLabel }}
            </p>
            <p class="mt-2 text-base font-medium text-ink">{{ copy.business }}</p>
          </div>
          <div>
            <p class="text-xs font-semibold tracking-[0.16em] text-muted">{{ copy.studioTitle }}</p>
            <p class="mt-2 text-sm leading-7 text-muted">{{ contactCopy.studio }}</p>
          </div>
          <div class="flex items-center gap-5 rounded-2xl border border-line bg-white p-5">
            <img
              :src="contactCopy.qrImage"
              alt="微信二维码"
              class="h-24 w-24 shrink-0 rounded-xl border border-line object-contain"
            />
            <a
              :href="`tel:${contactCopy.phone}`"
              class="text-xl font-bold tracking-wide text-brand transition hover:text-sky-700"
            >
              {{ contactCopy.phoneDisplay }}
            </a>
          </div>
        </div>
      </div>

      <div class="rounded-3xl border border-line bg-white p-6 shadow-sm shadow-ink/5 md:p-8">
        <h3 class="text-xl font-bold text-ink">项目需求表单</h3>
        <p class="mt-2 mb-6 text-sm leading-7 text-muted">
          填写需求后会先做本地校验。正式接收依赖服务端通知配置，未配置时可改用其他方式联系。
        </p>
        <ContactForm />
      </div>
    </div>
  </section>
</template>
