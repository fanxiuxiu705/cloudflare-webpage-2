<script setup lang="ts">
import page from '~/content/pages/contact.json'
import contactCopy from '~/content/contact.json'

usePageSeo(page.seo)

const faqs = [
  {
    q: '序光数字服务哪些区域？',
    a: '服务区域为山西临汾及全国，支持全国范围远程协作与交付。'
  },
  {
    q: '如何联系序光数字？',
    a: `可直接拨打 ${contactCopy.phoneDisplay}，或扫描页面上的微信二维码添加微信，也可以填写右侧项目需求表单。`
  },
  {
    q: '如何获取报价？',
    a: '通过电话或表单说明行业、目标和现有系统后，我们会评估适合的实现方式并给出方案与报价；首页热门方案页展示有参考价格。'
  }
]

useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a }
  }))
})
</script>

<template>
  <main>
    <PageHero
      eyebrow="LET'S TALK"
      :title="page.h1"
      :intro="page.intro"
      :items="[{ label: '首页', to: '/' }, { label: '联系我们' }]"
    >
      <div class="flex flex-wrap gap-x-10 gap-y-4 text-sm">
        <div>
          <p class="text-xs tracking-[0.16em] text-slate-500">SERVICE AREA</p>
          <p class="mt-1.5 font-medium text-white">{{ contactCopy.area }}</p>
        </div>
        <div>
          <p class="text-xs tracking-[0.16em] text-slate-500">BUSINESS</p>
          <p class="mt-1.5 font-medium text-white">网站建设 / 小程序 / 软件开发 / AI 应用</p>
        </div>
      </div>
    </PageHero>

    <div class="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-16">
      <div class="grid gap-8 lg:grid-cols-2">
        <div class="space-y-4">
          <article class="rounded-2xl border border-line bg-white p-6">
            <h2 class="font-semibold text-ink">电话咨询</h2>
            <a
              :href="`tel:${contactCopy.phone}`"
              class="mt-2 inline-block text-2xl font-bold tracking-wide text-brand transition hover:text-sky-700"
            >
              {{ contactCopy.phoneDisplay }}
            </a>
            <p class="mt-2 leading-7 text-muted">{{ contactCopy.phoneNote }}</p>
          </article>
          <article class="rounded-2xl border border-line bg-white p-6">
            <h2 class="font-semibold text-ink">微信二维码</h2>
            <img
              :src="contactCopy.qrImage"
              alt="微信二维码"
              class="mt-4 h-44 w-44 rounded-2xl border border-line object-contain"
            />
          </article>
          <article class="rounded-2xl border border-line bg-white p-6">
            <h2 class="font-semibold text-ink">工作室简介</h2>
            <p class="mt-2 leading-7 text-muted">{{ contactCopy.studio }}</p>
          </article>
          <article class="rounded-2xl border border-line bg-white p-6">
            <h2 class="font-semibold text-ink">服务区域</h2>
            <p class="mt-2 leading-7 text-muted">{{ contactCopy.area }}</p>
          </article>
        </div>
        <div class="rounded-3xl border border-line bg-white p-6 shadow-lg shadow-ink/5 md:p-8">
          <h2 class="text-xl font-semibold text-ink">项目需求表单</h2>
          <p class="mt-2 mb-6 text-sm text-muted">
            表单会做校验。正式接收依赖服务端通知配置，见项目文档中的环境变量说明。
          </p>
          <ContactForm />
        </div>
      </div>
    </div>

    <section class="mx-auto max-w-7xl px-6 pb-14 md:px-10 md:pb-16">
      <h2 class="text-2xl font-bold text-ink">常见问题</h2>
      <dl class="mt-6 grid gap-5 md:grid-cols-3">
        <div v-for="faq in faqs" :key="faq.q" class="rounded-2xl border border-line bg-white p-6">
          <dt class="font-semibold text-ink">{{ faq.q }}</dt>
          <dd class="mt-3 text-sm leading-7 text-muted">{{ faq.a }}</dd>
        </div>
      </dl>
    </section>
  </main>
</template>
