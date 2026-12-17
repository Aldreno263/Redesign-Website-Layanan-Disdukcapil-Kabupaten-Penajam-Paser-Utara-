<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseIcon from '../components/BaseIcon.vue'
import PageHeader from '../components/PageHeader.vue'
import ServiceCard from '../components/ServiceCard.vue'
import { categories, services } from '../data/layanan'
import { site } from '../data/site'
import { useExternalLink } from '../composables/useExternalLink'

const route = useRoute()
const router = useRouter()
const { confirmLeave } = useExternalLink()

const query = ref(route.query.q || '')
const category = ref('Semua')

watch(() => route.query.q, (q) => (query.value = q || ''))
watch(query, (q) => router.replace({ query: q.trim() ? { q: q.trim() } : {} }))

const haystack = (s) => [s.name, s.short, s.lead, s.category].join(' ').toLowerCase()

const filtered = computed(() => {
  const words = query.value.toLowerCase().replace(/ktp-el/g, 'ktp').split(/\s+/).filter(Boolean)
  return services.filter((s) => {
    if (category.value !== 'Semua' && s.category !== category.value) return false
    const text = haystack(s).replace(/ktp-el/g, 'ktp')
    return words.every((w) => text.includes(w))
  })
})

const count = (c) => (c === 'Semua' ? services.length : services.filter((s) => s.category === c).length)

function resetFilter() {
  query.value = ''
  category.value = 'Semua'
}
</script>

<template>
  <PageHeader
    title="Layanan Disdukcapil"
    lead="Pilih dokumen yang ingin Anda urus untuk melihat persyaratan, alur, dan tempat pengajuannya. Semua layanan gratis."
    :crumbs="[{ label: 'Layanan' }]"
  />

  <section class="py-8 lg:py-12">
    <div class="wrap">
      <div class="mb-5 flex flex-col gap-3.5 lg:mb-8 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <div class="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:px-0 lg:pb-0" role="tablist" aria-label="Kategori layanan">
          <button
            v-for="c in ['Semua', ...categories]"
            :key="c"
            type="button"
            role="tab"
            :aria-selected="category === c"
            class="inline-flex h-11.5 flex-none items-center whitespace-nowrap rounded-full border px-4.5 text-[0.9375rem] transition-colors cursor-pointer lg:text-base"
            :class="category === c ? 'border-brand-800 bg-brand-800 font-semibold text-white' : 'border-line bg-white font-medium hover:border-brand-800'"
            @click="category = c"
          >
            {{ c }} ({{ count(c) }})
          </button>
        </div>
        <div class="relative w-full lg:w-95">
          <label for="cari-layanan" class="sr-only">Cari nama layanan</label>
          <BaseIcon name="search" class="pointer-events-none absolute top-1/2 left-4.5 -translate-y-1/2 text-ink-2" />
          <input id="cari-layanan" v-model="query" type="search" placeholder="Cari nama layanan…" class="field-input pl-13" />
        </div>
      </div>

      <p class="mb-4 text-base text-ink-2" aria-live="polite">
        Menampilkan {{ filtered.length }} layanan<template v-if="query.trim()"> untuk “{{ query.trim() }}”</template>
      </p>

      <div v-if="filtered.length" class="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <ServiceCard v-for="s in filtered" :key="s.slug" :service="s" />
        <div class="flex flex-col gap-2.5 rounded-xl border border-brand-100 bg-brand-50 p-5 lg:gap-3.5 lg:p-7">
          <span class="icon-box bg-white"><BaseIcon name="help" /></span>
          <h3 class="text-[1.1875rem] lg:text-[1.3125rem]">Tidak menemukan layanan?</h3>
          <p class="flex-1 text-base text-ink-2 lg:text-[1.0625rem]">Tanyakan ke petugas lewat WhatsApp atau datang langsung ke loket informasi di MPP.</p>
          <div class="border-t border-brand-100 pt-4">
            <RouterLink to="/kontak" class="inline-flex items-center gap-1.5 font-semibold text-brand-800">Hubungi petugas <BaseIcon name="arrow" :size="20" /></RouterLink>
          </div>
        </div>
      </div>

      <div v-else class="flex flex-col items-center rounded-xl border border-dashed border-line px-6 py-14 text-center">
        <span class="icon-box"><BaseIcon name="search" /></span>
        <h3 class="mt-4 text-xl">Layanan tidak ditemukan</h3>
        <p class="mt-2 max-w-110 text-ink-2">Coba kata lain, misalnya “akta”, “KK”, atau “pindah”. Atau tanyakan langsung ke petugas.</p>
        <div class="mt-6 flex flex-col gap-3 sm:flex-row">
          <button type="button" class="btn btn-outline" @click="resetFilter">Tampilkan semua layanan</button>
          <RouterLink to="/kontak" class="btn btn-primary">Hubungi petugas</RouterLink>
        </div>
      </div>
    </div>
  </section>

  <section class="bg-surface py-12 lg:py-16">
    <div class="wrap flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
      <div>
        <h2 class="text-2xl lg:text-[1.75rem]">Sudah siap berkas? Ajukan dari rumah.</h2>
        <p class="mt-2 text-ink-2">Pengajuan online dilayani melalui Serambi Nusantara, portal resmi Disdukcapil PPU.</p>
      </div>
      <button type="button" class="btn btn-primary" @click="confirmLeave(site.serambiUrl, 'Buka Serambi Nusantara?', 'Siapkan NIK, nomor HP aktif, dan foto berkas persyaratan sebelum mengajukan.')">
        Buka Serambi Nusantara <BaseIcon name="ext" :size="20" />
      </button>
    </div>
  </section>
</template>
