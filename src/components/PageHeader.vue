<script setup>
import BaseIcon from './BaseIcon.vue'

defineProps({
  title: { type: String, required: true },
  lead: { type: String, default: '' },
  crumbs: { type: Array, default: () => [] },
  icon: { type: String, default: '' },
})
</script>

<template>
  <div class="border-b border-brand-100 bg-brand-50 pt-6 pb-7 lg:pt-10 lg:pb-12">
    <div class="wrap">
      <nav aria-label="Breadcrumb" class="mb-3 flex flex-wrap items-center gap-2 text-[0.9375rem] text-ink-2 lg:mb-4.5 lg:text-base">
        <RouterLink to="/" class="hover:text-brand-800 hover:underline">Beranda</RouterLink>
        <template v-for="c in crumbs" :key="c.label">
          <BaseIcon name="chev" :size="18" />
          <RouterLink v-if="c.to" :to="c.to" class="hover:text-brand-800 hover:underline">{{ c.label }}</RouterLink>
          <span v-else class="font-semibold text-ink" aria-current="page">{{ c.label }}</span>
        </template>
      </nav>
      <div class="flex items-center gap-5">
        <span v-if="icon" class="icon-box size-16 bg-white"><BaseIcon :name="icon" :size="28" /></span>
        <h1 class="text-[2rem] leading-tight lg:text-[2.75rem]">{{ title }}</h1>
      </div>
      <p v-if="lead" class="mt-3 max-w-180 text-[1.0625rem] text-ink-2 lg:text-xl">{{ lead }}</p>
      <slot />
    </div>
  </div>
</template>
