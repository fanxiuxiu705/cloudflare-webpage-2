<script setup lang="ts">
interface RelatedLink {
  label: string
  to: string
}

interface Highlight {
  title: string
  text: string
}

interface Section {
  title: string
  paragraphs: string[]
}

defineProps<{
  eyebrow?: string
  h1: string
  intro: string
  highlights: Highlight[]
  sections: Section[]
  related: RelatedLink[]
}>()
</script>

<template>
  <div>
    <PageHero :eyebrow="eyebrow" :title="h1" :intro="intro" />

    <div class="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-16">
      <div class="grid gap-4 md:grid-cols-2">
        <article
          v-for="item in highlights"
          :key="item.title"
          class="rounded-2xl border border-line bg-white p-6 transition hover:border-sky-300 hover:shadow-lg hover:shadow-ink/5"
        >
          <h2 class="text-lg font-semibold text-ink">{{ item.title }}</h2>
          <p class="mt-2 leading-7 text-muted">{{ item.text }}</p>
        </article>
      </div>

      <section v-for="section in sections" :key="section.title" class="mt-12 max-w-3xl">
        <h2 class="text-2xl font-semibold text-ink">{{ section.title }}</h2>
        <p
          v-for="paragraph in section.paragraphs"
          :key="paragraph"
          class="mt-4 leading-8 text-muted"
        >
          {{ paragraph }}
        </p>
      </section>

      <div class="mt-12 rounded-2xl border border-line bg-surface p-6">
        <h2 class="text-lg font-semibold text-ink">相关页面</h2>
        <div class="mt-4 flex flex-wrap gap-3">
          <NuxtLink
            v-for="item in related"
            :key="item.to"
            :to="item.to"
            class="rounded-full border border-line bg-white px-4 py-2 text-sm text-muted transition hover:border-sky-300 hover:text-brand"
          >
            {{ item.label }}
          </NuxtLink>
        </div>
      </div>

      <div class="mt-12">
        <ContactCta
          title="把需求说清楚，再决定技术形态。"
          text="告诉我行业、现有工具和希望减少的重复劳动，我们会给出适合的页面或系统范围。"
        />
      </div>
    </div>
  </div>
</template>
