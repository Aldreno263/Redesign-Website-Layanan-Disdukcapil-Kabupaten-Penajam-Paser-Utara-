<script setup>
import { useRoute } from 'vue-router'
import BaseIcon from './BaseIcon.vue'
import { navLinks } from '../data/site'

const route = useRoute()
const links = navLinks.filter((l) => l.to !== '/profil')
const isActive = (to) => (to === '/' ? route.path === '/' : route.path.startsWith(to))
</script>

<template>
  <nav class="fixed inset-x-0 bottom-0 z-40 grid h-19 grid-cols-4 border-t border-line bg-white lg:hidden" aria-label="Navigasi bawah">
    <RouterLink
      v-for="link in links"
      :key="link.to"
      :to="link.to"
      class="flex flex-col items-center justify-center gap-1 text-[0.8125rem] font-semibold"
      :class="isActive(link.to) ? 'text-brand-800' : 'text-ink-2'"
      :aria-current="isActive(link.to) ? 'page' : undefined"
    >
      <BaseIcon :name="link.icon" />{{ link.short || link.label }}
    </RouterLink>
  </nav>
</template>
