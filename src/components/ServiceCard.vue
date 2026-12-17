<script setup>
import BaseIcon from './BaseIcon.vue'

defineProps({
  service: { type: Object, required: true },
})
</script>

<template>
  <RouterLink
    :to="`/layanan/${service.slug}`"
    class="group flex flex-col gap-2.5 rounded-xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-800 hover:shadow-[0_12px_32px_rgba(5,61,34,0.10)] lg:gap-3.5 lg:p-7"
  >
    <div class="flex items-start justify-between">
      <span class="icon-box"><BaseIcon :name="service.icon" /></span>
      <span v-if="service.online" class="tag tag-g"><BaseIcon name="check" :size="18" />Bisa online</span>
      <span v-else class="tag tag-y"><BaseIcon name="building" :size="18" />Datang ke loket</span>
    </div>
    <h3 class="text-[1.1875rem] lg:text-[1.3125rem]">{{ service.name }}</h3>
    <p class="flex-1 text-base leading-normal text-ink-2 lg:text-[1.0625rem]">{{ service.short }}</p>
    <div class="flex items-center justify-between border-t border-line pt-4">
      <span class="tag tag-n">Gratis</span>
      <span class="inline-flex items-center gap-1.5 text-[1.0625rem] font-semibold text-brand-800">
        Lihat syarat <BaseIcon name="arrow" :size="20" class="transition group-hover:translate-x-1" />
      </span>
    </div>
  </RouterLink>
</template>
