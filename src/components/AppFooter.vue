<script setup>
import BaseIcon from './BaseIcon.vue'
import { site } from '../data/site'
import { services } from '../data/layanan'

const socials = [
  { icon: 'fb', label: 'Facebook' },
  { icon: 'ig', label: 'Instagram' },
  { icon: 'yt', label: 'YouTube' },
]
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-brand-900 pt-12 text-[#d6e6dc] lg:pt-18">
    <div class="wrap grid gap-8 md:grid-cols-2 lg:grid-cols-[22.5rem_1fr_1fr_1.3fr] lg:gap-12">
      <div>
        <span class="inline-flex rounded-[10px] bg-white px-3 py-2">
          <img src="/img/logo.jpg" alt="Logo MPP Penajam Paser Utara" class="h-11.25 w-47.5 object-cover" />
        </span>
        <p class="mt-4.5 text-base text-[#c6dacd]">
          Dinas Kependudukan dan Pencatatan Sipil Kabupaten Penajam Paser Utara. Melayani KTP-el, Kartu Keluarga, akta, dan surat pindah — gratis, tanpa calo.
        </p>
        <div class="mt-6 flex gap-2.5">
          <a v-for="s in socials" :key="s.icon" href="#" :aria-label="s.label" class="flex size-11 items-center justify-center rounded-[10px] border border-white/30 text-white hover:bg-white/10">
            <BaseIcon :name="s.icon" :size="20" />
          </a>
          <a :href="site.whatsappLink" target="_blank" rel="noopener" aria-label="WhatsApp" class="flex size-11 items-center justify-center rounded-[10px] border border-white/30 text-white hover:bg-white/10">
            <BaseIcon name="wa" :size="20" />
          </a>
        </div>
      </div>

      <div class="hidden md:block">
        <h4 class="mb-4.5 text-[1.0625rem] text-white">Layanan</h4>
        <ul class="flex flex-col gap-3 text-base">
          <li v-for="s in services.slice(0, 6)" :key="s.slug">
            <RouterLink :to="`/layanan/${s.slug}`" class="hover:text-white hover:underline">{{ s.name }}</RouterLink>
          </li>
        </ul>
      </div>

      <div class="hidden md:block">
        <h4 class="mb-4.5 text-[1.0625rem] text-white">Tautan</h4>
        <ul class="flex flex-col gap-3 text-base">
          <li><RouterLink to="/profil" class="hover:text-white hover:underline">Profil Disdukcapil</RouterLink></li>
          <li><RouterLink to="/berita" class="hover:text-white hover:underline">Berita &amp; Pengumuman</RouterLink></li>
          <li><RouterLink to="/kontak" class="hover:text-white hover:underline">Kontak &amp; Pengaduan</RouterLink></li>
          <li><a :href="site.serambiUrl" target="_blank" rel="noopener" class="hover:text-white hover:underline">Serambi Nusantara</a></li>
          <li><a :href="site.laporUrl" target="_blank" rel="noopener" class="hover:text-white hover:underline">SP4N LAPOR!</a></li>
        </ul>
      </div>

      <div>
        <h4 class="mb-4.5 text-[1.0625rem] text-white">Kontak Kantor</h4>
        <ul class="flex flex-col gap-3 text-base">
          <li class="flex items-start gap-3"><BaseIcon name="pin" :size="20" class="mt-0.5 text-accent" />{{ site.address }}</li>
          <li class="flex items-start gap-3"><BaseIcon name="phone" :size="20" class="mt-0.5 text-accent" />{{ site.phone }}</li>
          <li class="flex items-start gap-3"><BaseIcon name="wa" :size="20" class="mt-0.5 text-accent" />WA {{ site.whatsapp }}</li>
          <li class="flex items-start gap-3"><BaseIcon name="mail" :size="20" class="mt-0.5 text-accent" />{{ site.email }}</li>
          <li class="flex items-start gap-3"><BaseIcon name="clock" :size="20" class="mt-0.5 text-accent" />{{ site.hours }}</li>
        </ul>
      </div>
    </div>

    <div class="mt-8 border-t border-white/15 lg:mt-14">
      <div class="wrap flex flex-col gap-2.5 py-5 text-sm text-[#a9c5b4] sm:flex-row sm:items-center sm:justify-between lg:h-18 lg:py-0 lg:text-[0.9375rem]">
        <span>© {{ year }} Diskominfo Kabupaten Penajam Paser Utara</span>
        <span class="flex gap-6"><a href="#" class="hover:text-white">Kebijakan Privasi</a><a href="#" class="hover:text-white">Peta Situs</a></span>
      </div>
    </div>
  </footer>
</template>
