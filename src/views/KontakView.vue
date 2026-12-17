<script setup>
import BaseIcon from '../components/BaseIcon.vue'
import PageHeader from '../components/PageHeader.vue'
import SectionHeading from '../components/SectionHeading.vue'
import StepList from '../components/StepList.vue'
import ComplaintForm from '../components/ComplaintForm.vue'
import { site } from '../data/site'
import { useExternalLink } from '../composables/useExternalLink'

const { confirmLeave } = useExternalLink()

const channels = [
  { icon: 'wa', title: 'WhatsApp Helpdesk', value: site.whatsapp, note: 'Balasan di jam kerja', href: site.whatsappLink },
  { icon: 'phone', title: 'Call center', value: site.phone, note: 'Senin–Jumat', href: `tel:${site.phone.replace(/\D/g, '')}` },
  { icon: 'mail', title: 'Email', value: site.email, note: 'Untuk surat resmi', href: `mailto:${site.email}` },
  { icon: 'clock', title: 'Jam layanan', value: '08.00–15.30 WITA', note: 'Senin–Jumat' },
]
const flow = [
  { title: 'Kirim pengaduan', text: 'Lewat formulir ini, WhatsApp, atau loket informasi.' },
  { title: 'Diterima petugas', text: 'Anda mendapat nomor tiket melalui WhatsApp.' },
  { title: 'Ditindaklanjuti', text: 'Paling lambat 3 hari kerja sejak pengaduan diterima.' },
  { title: 'Selesai', text: 'Petugas mengabari hasilnya dan meminta penilaian Anda.' },
]
</script>

<template>
  <PageHeader
    title="Kontak & Pengaduan"
    lead="Tanyakan persyaratan, laporkan kendala, atau sampaikan saran. Kami membalas di hari kerja."
    :crumbs="[{ label: 'Kontak & Pengaduan' }]"
  />

  <section class="py-10 lg:py-14">
    <div class="wrap grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      <component
        :is="c.href ? 'a' : 'div'"
        v-for="c in channels"
        :key="c.title"
        :href="c.href"
        :target="c.href?.startsWith('http') ? '_blank' : undefined"
        :rel="c.href?.startsWith('http') ? 'noopener' : undefined"
        class="flex items-center gap-4 rounded-xl border border-line p-4.5 lg:block lg:p-6"
        :class="c.href ? 'hover:border-brand-800' : ''"
      >
        <span class="icon-box lg:mb-4.5"><BaseIcon :name="c.icon" /></span>
        <div class="min-w-0">
          <h4 class="text-[1.0625rem]">{{ c.title }}</h4>
          <p class="mt-1 truncate text-[1.0625rem] font-semibold">{{ c.value }}</p>
          <span class="text-[0.9375rem] text-ink-2">{{ c.note }}</span>
        </div>
      </component>
    </div>
  </section>

  <section class="bg-surface py-14 lg:py-24">
    <div class="wrap grid gap-10 lg:grid-cols-[1fr_32.5rem] lg:gap-16">
      <div>
        <div class="eyebrow">Form pengaduan</div>
        <h2 class="text-[1.625rem] lg:text-[2rem]">Sampaikan keluhan atau pertanyaan</h2>
        <p class="mt-2.5 text-ink-2">Jangan cantumkan NIK atau nomor KK di formulir ini.</p>
        <div class="mt-7">
          <ComplaintForm />
        </div>
      </div>
      <div>
        <h3 class="mb-5 text-[1.375rem] lg:mt-16">Alur pengaduan</h3>
        <StepList :steps="flow" />
        <div class="card mt-8">
          <h4 class="text-lg">Belum ditanggapi?</h4>
          <p class="mt-1.5 text-base text-ink-2">Laporkan ke kanal pengaduan nasional SP4N LAPOR!.</p>
          <button type="button" class="btn btn-outline mt-5 w-full" @click="confirmLeave(site.laporUrl, 'Buka SP4N LAPOR!?', 'Kanal pengaduan pelayanan publik nasional. Sertakan nomor tiket pengaduan Anda bila ada.')">
            Buka SP4N LAPOR! <BaseIcon name="ext" :size="20" />
          </button>
        </div>
      </div>
    </div>
  </section>

  <section id="lokasi" class="scroll-mt-24 py-14 lg:py-24">
    <div class="wrap">
      <SectionHeading eyebrow="Lokasi" title="Gedung MPP Penajam" :text="site.address">
        <button type="button" class="btn btn-outline self-start md:self-auto" @click="confirmLeave(site.mapsUrl, 'Buka Google Maps?', 'Lokasi Gedung MPP Penajam akan dibuka di Google Maps.')">
          <BaseIcon name="ext" :size="20" /> Buka di Google Maps
        </button>
      </SectionHeading>
      <div class="relative h-50 overflow-hidden rounded-xl border border-line bg-[#e3ebe5] lg:h-75" role="img" aria-label="Ilustrasi peta lokasi Gedung MPP Penajam">
        <div class="absolute inset-x-0 top-[58%] h-4.5 bg-white" />
        <div class="absolute inset-y-0 left-[36%] w-4 bg-white" />
        <div class="absolute inset-y-0 left-[66%] w-3 bg-white" />
        <div class="absolute top-[42%] left-1/2 -ml-6 size-12 -rotate-45 rounded-[50%_50%_50%_0] border-4 border-white bg-brand-800" />
      </div>
    </div>
  </section>
</template>
