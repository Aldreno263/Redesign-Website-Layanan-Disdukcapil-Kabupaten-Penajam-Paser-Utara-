<script setup>
import BaseIcon from '../components/BaseIcon.vue'
</script>

<template>
  <section class="py-20 lg:py-32">
    <div class="wrap flex flex-col items-center text-center">
      <span class="icon-box size-16"><BaseIcon name="help" :size="32" /></span>
      <h1 class="mt-6 text-[2rem] lg:text-[2.75rem]">Halaman tidak ditemukan</h1>
      <p class="mt-3 max-w-120 text-ink-2">Alamat yang Anda buka mungkin salah ketik atau halamannya sudah dipindahkan.</p>
      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        <RouterLink to="/" class="btn btn-primary"><BaseIcon name="home" :size="20" /> Kembali ke Beranda</RouterLink>
        <RouterLink to="/layanan" class="btn btn-outline">Lihat semua layanan</RouterLink>
      </div>
    </div>
  </section>
</template>
