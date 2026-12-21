<script setup lang="ts">
import page from '~/content/pages/about.json'

usePageSeo(page.seo)
</script>

<template>
  <main>
    <PageHero
      eyebrow="ABOUT SEQUENCE"
      :title="page.h1"
      :intro="page.position"
      :items="[{ label: '首页', to: '/' }, { label: '关于我们' }]"
    >
      <p class="text-lg font-medium text-sky-300">{{ page.tagline }}</p>
    </PageHero>

    <div class="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-16">
      <div class="max-w-3xl space-y-4">
        <p v-for="paragraph in page.paragraphs" :key="paragraph" class="leading-8 text-muted">
          {{ paragraph }}
        </p>
      </div>

      <h2 class="mt-14 text-2xl font-semibold text-ink">核心业务</h2>
      <ul class="mt-5 grid gap-3 md:grid-cols-2">
        <li
          v-for="item in page.services"
          :key="item"
          class="rounded-2xl border border-line bg-white px-5 py-4 text-sm text-ink transition hover:border-sky-300"
        >
          {{ item }}
        </li>
      </ul>

      <div class="mt-14 grid gap-4 md:grid-cols-3">
        <article
          v-for="item in page.principles"
          :key="item.title"
          class="rounded-2xl border border-line bg-surface p-6"
        >
          <h2 class="text-lg font-semibold text-ink">{{ item.title }}</h2>
          <p class="mt-2 leading-7 text-muted">{{ item.text }}</p>
        </article>
      </div>

      <div class="mt-14">
        <ContactCta
          title="先沟通范围，再开始设计或开发。"
          text="关于我们页不展示未确认的团队规模和客户数量。项目细节请走咨询入口。"
        />
      </div>
    </div>
  </main>
</template>
