<script setup lang="ts">
import headerCopy from '~/content/components/SiteHeader.json'

interface NavChild {
  label: string
  to: string
}

interface NavItem {
  label: string
  to: string
  children?: NavChild[]
}

const copy = headerCopy
const navigation = copy.navigation as NavItem[]
const route = useRoute()
const open = ref(false)
const servicesOpen = ref(false)
const dropdownOpen = ref(false)

function isActivePath(path: string) {
  if (path === '/') {
    return route.path === '/'
  }
  return route.path === path || route.path.startsWith(path)
}

function isActive(item: NavItem) {
  const paths = item.children ? item.children.map((child) => child.to) : [item.to]
  return paths.some(isActivePath)
}

watch(open, (value) => {
  if (!value) {
    servicesOpen.value = false
  }
})

watch(
  () => route.path,
  () => {
    dropdownOpen.value = false
  }
)
</script>

<template>
  <header
    class="sticky top-0 z-50 border-b border-white/10 bg-[#0A1122]/90 text-white backdrop-blur-xl"
  >
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 md:px-10">
      <NuxtLink to="/" class="flex items-center gap-3" :aria-label="copy.brandHomeLabel">
        <span
          class="grid h-10 w-10 place-items-center rounded-xl bg-brand text-sm font-bold text-white shadow-lg shadow-sky-900/40"
          aria-hidden="true"
        >
          {{ copy.brandInitial }}
        </span>
        <span class="flex flex-col leading-tight">
          <span class="text-sm font-bold tracking-wide">{{ copy.brandName }}</span>
          <span class="text-[9px] tracking-[0.28em] text-slate-400">{{ copy.brandNameEn }}</span>
        </span>
      </NuxtLink>

      <nav class="hidden items-center gap-7 lg:flex" :aria-label="copy.navigationLabel">
        <template v-for="item in navigation" :key="item.label">
          <div
            v-if="item.children"
            class="relative"
            @mouseenter="dropdownOpen = true"
            @mouseleave="dropdownOpen = false"
            @focusin="dropdownOpen = true"
            @focusout="dropdownOpen = false"
          >
            <NuxtLink
              :to="item.to"
              class="inline-flex items-center gap-1 text-sm transition"
              :class="
                isActive(item) ? 'font-semibold text-sky-300' : 'text-slate-300 hover:text-white'
              "
              @click="dropdownOpen = false"
            >
              {{ item.label }}
              <span aria-hidden="true" class="text-[10px]">▾</span>
            </NuxtLink>
            <div v-if="dropdownOpen" class="absolute left-0 top-full z-20 min-w-48 pt-3">
              <div
                class="rounded-2xl border border-white/10 bg-[#0D1526] p-2 shadow-2xl shadow-black/40"
              >
                <NuxtLink
                  v-for="child in item.children"
                  :key="child.to"
                  :to="child.to"
                  class="block rounded-xl px-3 py-2 text-sm transition"
                  :class="
                    isActivePath(child.to)
                      ? 'bg-sky-500/20 text-sky-300'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  "
                  @click="dropdownOpen = false"
                >
                  {{ child.label }}
                </NuxtLink>
              </div>
            </div>
          </div>
          <NuxtLink
            v-else
            :to="item.to"
            class="text-sm transition"
            :class="
              isActive(item) ? 'font-semibold text-sky-300' : 'text-slate-300 hover:text-white'
            "
          >
            {{ item.label }}
          </NuxtLink>
        </template>
      </nav>

      <div class="flex items-center gap-3">
        <NuxtLink
          :to="copy.contactLink"
          class="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-900/40 transition hover:opacity-90"
        >
          {{ copy.contactAction }}
        </NuxtLink>
        <button
          type="button"
          class="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white lg:hidden"
          :aria-expanded="open"
          :aria-label="open ? copy.menuClose : copy.menuOpen"
          @click="open = !open"
        >
          <span class="sr-only">{{ open ? copy.menuClose : copy.menuOpen }}</span>
          <span aria-hidden="true">{{ open ? '×' : '☰' }}</span>
        </button>
      </div>
    </div>

    <div v-if="open" class="border-t border-white/10 bg-[#0A1122] lg:hidden">
      <nav
        class="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4"
        :aria-label="copy.navigationLabel"
      >
        <template v-for="item in navigation" :key="item.label">
          <div v-if="item.children">
            <button
              type="button"
              class="flex w-full items-center justify-between py-2 text-left text-sm"
              :class="isActive(item) ? 'font-semibold text-sky-300' : 'text-white'"
              :aria-expanded="servicesOpen"
              @click="servicesOpen = !servicesOpen"
            >
              {{ item.label }}
              <span aria-hidden="true">{{ servicesOpen ? '−' : '+' }}</span>
            </button>
            <div
              v-if="servicesOpen"
              class="mb-2 ml-3 flex flex-col gap-1 border-l border-white/10 pl-3"
            >
              <NuxtLink
                v-for="child in item.children"
                :key="child.to"
                :to="child.to"
                class="py-1.5 text-sm"
                :class="isActivePath(child.to) ? 'font-semibold text-sky-300' : 'text-slate-300'"
                @click="open = false"
              >
                {{ child.label }}
              </NuxtLink>
            </div>
          </div>
          <NuxtLink
            v-else
            :to="item.to"
            class="py-2 text-sm"
            :class="isActive(item) ? 'font-semibold text-sky-300' : 'text-white'"
            @click="open = false"
          >
            {{ item.label }}
          </NuxtLink>
        </template>
      </nav>
    </div>
  </header>
</template>
