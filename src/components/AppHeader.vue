<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import BaseIcon from './BaseIcon.vue'
import { navLinks, site } from '../data/site'
import { useExternalLink } from '../composables/useExternalLink'

const route = useRoute()
const open = ref(false)
const { confirmLeave } = useExternalLink()

const isActive = (to) => (to === '/' ? route.path === '/' : route.path.startsWith(to))

watch(() => route.fullPath, () => (open.value = false))

function ajukan() {
  open.value = false
  confirmLeave(site.serambiUrl, 'Buka Serambi Nusantara?', 'Pengajuan online Disdukcapil dilayani di portal resmi Serambi Nusantara. Siapkan NIK, nomor HP aktif, dan foto berkas persyaratan.')
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-white">
    <div class="wrap flex h-17 items-center justify-between gap-6 lg:h-21">
      <RouterLink to="/" class="flex-none" aria-label="Beranda Disdukcapil PPU">
        <img src="/img/logo.jpg" alt="Logo MPP Penajam Paser Utara" class="h-9 w-38 object-cover lg:h-11.25 lg:w-47.5" />
      </RouterLink>

      <nav class="hidden items-center gap-1 lg:flex" aria-label="Menu utama">
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="rounded-lg px-4 py-2.5 text-[1.0625rem] transition-colors"
          :class="isActive(link.to) ? 'bg-brand-50 font-bold text-brand-800' : 'font-medium text-ink hover:bg-surface'"
          :aria-current="isActive(link.to) ? 'page' : undefined"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <button type="button" class="btn btn-primary hidden lg:inline-flex" @click="ajukan">
        Ajukan Online <BaseIcon name="ext" :size="20" />
      </button>

      <button
        type="button"
        class="inline-flex h-11.5 items-center gap-2 rounded-[10px] border-[1.5px] border-line px-3.5 text-base font-semibold cursor-pointer lg:hidden"
        :aria-expanded="open"
        aria-controls="menu-mobile"
        @click="open = !open"
      >
        <BaseIcon :name="open ? 'close' : 'menu'" />{{ open ? 'Tutup' : 'Menu' }}
      </button>
    </div>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <nav v-if="open" id="menu-mobile" class="absolute inset-x-0 top-full border-b border-line bg-white shadow-lg lg:hidden" aria-label="Menu mobile">
        <div class="wrap flex flex-col gap-1 py-4">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="flex items-center gap-3 rounded-lg px-4 py-3.5 text-lg"
            :class="isActive(link.to) ? 'bg-brand-50 font-bold text-brand-800' : 'font-medium'"
          >
            <BaseIcon :name="link.icon" />{{ link.label }}
          </RouterLink>
          <button type="button" class="btn btn-primary mt-3 w-full" @click="ajukan">
            Ajukan Online <BaseIcon name="ext" :size="20" />
          </button>
        </div>
      </nav>
    </Transition>
  </header>
</template>
