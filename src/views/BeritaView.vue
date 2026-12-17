<script setup>
import { computed, ref } from 'vue'
import BaseIcon from '../components/BaseIcon.vue'
import PageHeader from '../components/PageHeader.vue'
import NewsCard from '../components/NewsCard.vue'
import { news, newsCategories } from '../data/berita'

const [headline, ...rest] = news
const category = ref('Semua')
const query = ref('')

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return rest.filter((n) =>
    (category.value === 'Semua' || n.category === category.value) &&
    (!q || `${n.title} ${n.excerpt}`.toLowerCase().includes(q)),
  )
})
</script>

<template>
  <PageHeader
    title="Berita & Pengumuman"
    lead="Jadwal pelayanan keliling, perubahan aturan, dan kegiatan Disdukcapil Penajam Paser Utara."
    :crumbs="[{ label: 'Berita & Pengumuman' }]"
  />

  <section class="py-8 lg:py-14">
    <div class="wrap">
      <article class="mb-8 grid items-center gap-5 border-b border-line pb-8 lg:mb-16 lg:grid-cols-[1.25fr_1fr] lg:gap-12 lg:pb-16">
        <img :src="headline.img" :alt="headline.title" class="h-52.5 w-full rounded-[14px] object-cover lg:h-100" />
        <div>
          <div class="flex items-center gap-3.5 text-[0.9375rem] text-ink-2">
            <span class="tag tag-g h-6.5 text-[0.8125rem]">{{ headline.category }}</span><span>{{ headline.date }}</span>
          </div>
          <h2 class="mt-3 text-[1.375rem] leading-snug lg:text-[1.875rem]">{{ headline.title }}</h2>
          <p class="mt-3.5 text-ink-2">{{ headline.excerpt }}</p>
        </div>
      </article>

      <div class="mb-5 flex flex-col gap-3.5 lg:mb-8 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <div class="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:px-0 lg:pb-0" role="tablist" aria-label="Kategori berita">
          <button
            v-for="c in ['Semua', ...newsCategories]"
            :key="c"
            type="button"
            role="tab"
            :aria-selected="category === c"
            class="inline-flex h-11.5 flex-none items-center whitespace-nowrap rounded-full border px-4.5 text-[0.9375rem] transition-colors cursor-pointer lg:text-base"
            :class="category === c ? 'border-brand-800 bg-brand-800 font-semibold text-white' : 'border-line bg-white font-medium hover:border-brand-800'"
            @click="category = c"
          >
            {{ c }}
          </button>
        </div>
        <div class="relative w-full lg:w-95">
          <label for="cari-berita" class="sr-only">Cari berita</label>
          <BaseIcon name="search" class="pointer-events-none absolute top-1/2 left-4.5 -translate-y-1/2 text-ink-2" />
          <input id="cari-berita" v-model="query" type="search" placeholder="Cari berita…" class="field-input pl-13" />
        </div>
      </div>

      <div v-if="filtered.length" class="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-8">
        <NewsCard v-for="n in filtered" :key="n.id" :item="n" />
      </div>
      <p v-else class="rounded-xl border border-dashed border-line px-6 py-12 text-center text-ink-2" aria-live="polite">
        Belum ada berita yang cocok. Coba kategori atau kata kunci lain.
      </p>
    </div>
  </section>
</template>
