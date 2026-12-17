<script setup>
import { ref, watchEffect } from 'vue'
import BaseIcon from './BaseIcon.vue'
import { site } from '../data/site'

const sizes = [
  { label: 'A-', value: '87.5%', name: 'Teks kecil' },
  { label: 'A', value: '100%', name: 'Teks normal' },
  { label: 'A+', value: '112.5%', name: 'Teks besar' },
]
const current = ref(localStorage.getItem('text-size') || '100%')

watchEffect(() => {
  document.documentElement.style.setProperty('--root-size', current.value)
  localStorage.setItem('text-size', current.value)
})
</script>

<template>
  <div class="bg-brand-900 text-[0.9375rem] text-[#e4efe8]">
    <div class="wrap flex h-11 items-center justify-between gap-4">
      <div class="flex items-center gap-7">
        <span class="hidden items-center gap-2 lg:inline-flex"><BaseIcon name="clock" :size="18" />{{ site.hours }}</span>
        <a :href="`tel:${site.phone.replace(/\D/g, '')}`" class="inline-flex items-center gap-2 hover:text-white">
          <BaseIcon name="phone" :size="18" /><span class="hidden sm:inline">Call center</span> {{ site.phone }}
        </a>
        <span class="hidden items-center gap-2 xl:inline-flex"><BaseIcon name="pin" :size="18" />Gedung MPP, Penajam</span>
      </div>
      <div class="flex items-center gap-1.5" role="group" aria-label="Ukuran teks">
        <span class="mr-1 hidden sm:inline">Ukuran teks</span>
        <button
          v-for="s in sizes"
          :key="s.value"
          type="button"
          :aria-label="s.name"
          :aria-pressed="current === s.value"
          class="inline-flex h-7.5 min-w-8.5 items-center justify-center rounded-md border border-white/45 text-sm font-semibold transition-colors cursor-pointer"
          :class="current === s.value ? 'bg-white text-brand-900' : 'text-white hover:bg-white/10'"
          @click="current = s.value"
        >
          {{ s.label }}
        </button>
      </div>
    </div>
  </div>
</template>
