<script setup>
defineProps({
  item: { type: Object, required: true },
  layout: { type: String, default: 'card' }, // card | row
})

const tagClass = { Pengumuman: 'tag-y', Kegiatan: 'tag-g', 'Jadwal Keliling': 'tag-n' }
</script>

<template>
  <article v-if="layout === 'row'" class="grid grid-cols-[6.875rem_1fr] gap-3.5 border-b border-line py-4 first:pt-0 lg:grid-cols-[11.25rem_1fr] lg:gap-5.5 lg:py-5">
    <img :src="item.img" :alt="item.title" loading="lazy" class="h-21 w-full rounded-[10px] object-cover lg:h-31" />
    <div>
      <div class="flex items-center gap-3.5 text-[0.9375rem] text-ink-2">
        <span class="tag h-6.5 text-[0.8125rem]" :class="tagClass[item.category]">{{ item.category }}</span>
        <span>{{ item.date }}</span>
      </div>
      <h4 class="mt-2 text-base leading-snug lg:text-lg">{{ item.title }}</h4>
    </div>
  </article>

  <article v-else>
    <img :src="item.img" :alt="item.title" loading="lazy" class="h-50 w-full rounded-xl object-cover lg:h-55" />
    <div class="mt-4.5 flex items-center gap-3.5 text-[0.9375rem] text-ink-2">
      <span class="tag h-6.5 text-[0.8125rem]" :class="tagClass[item.category]">{{ item.category }}</span>
      <span>{{ item.date }}</span>
    </div>
    <h3 class="mt-2.5 text-xl leading-snug">{{ item.title }}</h3>
    <p class="mt-2 text-base leading-normal text-ink-2">{{ item.excerpt }}</p>
  </article>
</template>
