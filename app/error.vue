<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const isNotFound = computed(() => props.error.statusCode === 404)
</script>

<template>
  <NuxtLayout>
    <main class="mx-auto min-h-[65vh] max-w-7xl px-6 py-20 md:px-10 md:py-28">
      <p class="text-sm font-medium text-brand">{{ isNotFound ? '404' : error.statusCode }}</p>
      <h1 class="mt-3 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
        {{ isNotFound ? '页面不存在' : '页面暂时无法访问' }}
      </h1>
      <p class="mt-4 max-w-xl leading-8 text-muted">
        {{
          isNotFound
            ? '链接可能已更新。请返回首页，或从服务、案例、资讯入口继续浏览。'
            : '请稍后重试。若问题持续出现，请通过联系页沟通。'
        }}
      </p>
      <div class="mt-8 flex flex-wrap gap-3">
        <NuxtLink to="/" class="rounded-full bg-brand px-5 py-3 text-sm font-medium text-white"
          >返回首页</NuxtLink
        >
        <NuxtLink
          to="/contact/"
          class="rounded-full border border-line px-5 py-3 text-sm font-medium text-ink"
          >联系我们</NuxtLink
        >
      </div>
    </main>
  </NuxtLayout>
</template>
