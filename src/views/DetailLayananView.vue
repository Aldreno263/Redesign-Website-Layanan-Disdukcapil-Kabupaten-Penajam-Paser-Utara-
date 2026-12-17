<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import BaseIcon from '../components/BaseIcon.vue'
import PageHeader from '../components/PageHeader.vue'
import StepList from '../components/StepList.vue'
import FaqAccordion from '../components/FaqAccordion.vue'
import NotFoundView from './NotFoundView.vue'
import { getService } from '../data/layanan'
import { site } from '../data/site'
import { useExternalLink } from '../composables/useExternalLink'

const route = useRoute()
const { confirmLeave } = useExternalLink()
const service = computed(() => getService(route.params.slug))
watchEffect(() => {
  if (service.value) document.title = `${service.value.name} — Disdukcapil PPU`
})

const genericFaq = [
  { q: 'Apakah layanan ini dipungut biaya?', a: 'Tidak. Seluruh layanan administrasi kependudukan gratis.' },
  { q: 'Bolehkah diwakilkan keluarga?', a: 'Boleh untuk penyerahan berkas, dengan surat kuasa dan KTP-el pemberi serta penerima kuasa.' },
]

function ajukan() {
  confirmLeave(site.serambiUrl, `Ajukan ${service.value.name} online?`, 'Anda akan diarahkan ke Serambi Nusantara. Siapkan NIK, nomor HP aktif, dan foto berkas di halaman ini.')
}
</script>

<template>
  <NotFoundView v-if="!service" />
  <template v-else>
    <PageHeader
      :title="service.name"
      :lead="service.lead"
      :icon="service.icon"
      :crumbs="[{ label: 'Layanan', to: '/layanan' }, { label: service.name }]"
    />

    <section class="py-8 lg:py-12">
      <div class="wrap grid grid-cols-1 items-start gap-9 lg:grid-cols-[1fr_23.75rem] lg:gap-14">
        <div>
          <dl class="mb-8 grid rounded-xl border border-line sm:grid-cols-3 lg:mb-12">
            <div class="flex items-center justify-between px-4.5 py-4 sm:block sm:px-6 sm:py-5.5">
              <dt class="flex items-center gap-2 text-[0.9375rem] text-ink-2"><BaseIcon name="wallet" :size="20" />Biaya</dt>
              <dd class="font-head text-[1.0625rem] font-bold sm:mt-1.5 sm:text-xl">Gratis</dd>
            </div>
            <div class="flex items-center justify-between border-t border-line px-4.5 py-4 sm:block sm:border-t-0 sm:border-l sm:px-6 sm:py-5.5">
              <dt class="flex items-center gap-2 text-[0.9375rem] text-ink-2"><BaseIcon name="clock" :size="20" />Perkiraan waktu</dt>
              <dd class="font-head text-[1.0625rem] font-bold sm:mt-1.5 sm:text-xl">{{ service.time }}</dd>
            </div>
            <div class="flex items-center justify-between border-t border-line px-4.5 py-4 sm:block sm:border-t-0 sm:border-l sm:px-6 sm:py-5.5">
              <dt class="flex items-center gap-2 text-[0.9375rem] text-ink-2"><BaseIcon name="send" :size="20" />Cara pengajuan</dt>
              <dd class="font-head text-[1.0625rem] font-bold sm:mt-1.5 sm:text-xl">{{ service.online ? 'Online / loket' : 'Di loket' }}</dd>
            </div>
          </dl>

          <div class="mb-9 lg:mb-12">
            <h2 class="mb-5 text-[1.375rem] lg:text-[1.625rem]">Berkas yang perlu disiapkan</h2>
            <ul class="rounded-xl border border-line">
              <li v-for="r in service.requirements" :key="r.title" class="flex items-start gap-4 border-line p-4 not-first:border-t lg:px-5.5 lg:py-5">
                <span class="mt-px flex size-7 flex-none items-center justify-center rounded-md bg-brand-800 text-white"><BaseIcon name="check" :size="18" :stroke-width="3" /></span>
                <div><b class="block text-[1.0625rem] lg:text-lg">{{ r.title }}</b><span class="text-base text-ink-2">{{ r.text }}</span></div>
              </li>
            </ul>
            <div class="mt-4 flex gap-3.5 rounded-[10px] border border-[#ecd97a] bg-accent-50 px-5 py-4.5 text-base text-[#4d3f00]">
              <BaseIcon name="info" class="flex-none" />
              <span>Persyaratan dapat berubah sesuai aturan terbaru. Bila ragu, tanyakan ke petugas sebelum datang.</span>
            </div>
          </div>

          <div class="mb-9 lg:mb-12">
            <h2 class="mb-5 text-[1.375rem] lg:text-[1.625rem]">{{ service.online ? 'Alur pengajuan online' : 'Alur pengajuan di loket' }}</h2>
            <StepList :steps="service.steps" />
          </div>

          <div>
            <h2 class="mb-5 text-[1.375rem] lg:text-[1.625rem]">Pertanyaan seputar {{ service.name.toLowerCase() }}</h2>
            <FaqAccordion :items="service.faq || genericFaq" />
          </div>
        </div>

        <aside class="flex flex-col gap-5 lg:sticky lg:top-28">
          <div class="card border-brand-800 bg-brand-800">
            <h3 class="text-[1.375rem] text-white">{{ service.online ? 'Ajukan sekarang' : 'Datang ke loket' }}</h3>
            <p class="mt-2 text-[#dcebe2]">
              {{ service.online ? 'Berkas sudah lengkap? Ajukan dari rumah tanpa antre.' : 'Layanan ini dilayani langsung oleh petugas di Gedung MPP.' }}
            </p>
            <button v-if="service.online" type="button" class="btn btn-yellow mt-5 w-full" @click="ajukan">
              Ajukan di Serambi Nusantara <BaseIcon name="ext" :size="20" />
            </button>
            <RouterLink v-else to="/kontak#lokasi" class="btn btn-yellow mt-5 w-full">
              <BaseIcon name="pin" :size="20" /> Lihat lokasi loket
            </RouterLink>
            <a v-if="service.form" href="#" class="btn btn-ghost-w mt-3 w-full" @click.prevent>
              <BaseIcon name="download" :size="20" /> Unduh formulir {{ service.form }}
            </a>
          </div>
          <div class="card">
            <h3 class="text-xl">Ingin datang langsung?</h3>
            <ul class="mt-3">
              <li class="flex gap-3.5 py-2.5 text-base text-ink-2"><BaseIcon name="pin" :size="20" class="mt-0.5 text-brand-800" />Loket Disdukcapil, Gedung MPP Penajam, Kab. Penajam Paser Utara</li>
              <li class="flex gap-3.5 py-2.5 text-base text-ink-2"><BaseIcon name="clock" :size="20" class="mt-0.5 text-brand-800" />{{ site.hours }}</li>
              <li class="flex gap-3.5 py-2.5 text-base text-ink-2"><BaseIcon name="file" :size="20" class="mt-0.5 text-brand-800" />Bawa dokumen asli dan fotokopinya</li>
            </ul>
            <RouterLink to="/kontak#lokasi" class="btn btn-outline mt-5 w-full"><BaseIcon name="pin" :size="20" /> Lihat lokasi</RouterLink>
          </div>
          <div class="card">
            <h3 class="text-xl">Masih bingung?</h3>
            <p class="mt-1.5 text-base text-ink-2">Tanyakan langsung ke petugas di jam kerja.</p>
            <a :href="site.whatsappLink" target="_blank" rel="noopener" class="btn btn-outline mt-5 w-full"><BaseIcon name="wa" :size="20" /> Chat WhatsApp</a>
          </div>
        </aside>
      </div>
    </section>
  </template>
</template>
