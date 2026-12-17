<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseIcon from '../components/BaseIcon.vue'
import SectionHeading from '../components/SectionHeading.vue'
import ServiceCard from '../components/ServiceCard.vue'
import NewsCard from '../components/NewsCard.vue'
import FaqAccordion from '../components/FaqAccordion.vue'
import { services } from '../data/layanan'
import { news } from '../data/berita'
import { site } from '../data/site'
import { useExternalLink } from '../composables/useExternalLink'

const router = useRouter()
const { confirmLeave } = useExternalLink()
const query = ref('')

const popular = ['KTP-el', 'Kartu Keluarga', 'Akta kelahiran', 'Pindah']
const featured = services.filter((s) => s.slug !== 'akta-perkawinan' && s.slug !== 'legalisir')

function search(q = query.value) {
  router.push({ path: '/layanan', query: q.trim() ? { q: q.trim() } : {} })
}
const openSerambi = () =>
  confirmLeave(site.serambiUrl, 'Buka Serambi Nusantara?', 'Pengajuan online dan cek status berkas dilayani di portal resmi Serambi Nusantara.')

const steps = [
  { title: 'Pilih layanan', text: 'Buka halaman layanan dan baca daftar persyaratannya.' },
  { title: 'Siapkan berkas', text: 'Foto atau pindai dokumen asli dengan jelas, tidak buram.' },
  { title: 'Ajukan permohonan', text: 'Kirim lewat Serambi Nusantara atau serahkan di loket MPP.' },
  { title: 'Terima dokumen', text: 'Unduh dokumen digital, atau ambil di loket saat ada pemberitahuan.' },
]
const facts = [
  { icon: 'building', title: 'Gedung terpadu', text: 'Loket fisik di Gedung MPP dan layanan online dalam satu sistem.' },
  { icon: 'network', title: '21+ instansi', text: 'Dinas daerah, BPJS, BPN, kepolisian, dan perbankan.' },
  { icon: 'phonedev', title: 'Bisa lewat HP', text: 'Ajukan izin, cetak mandiri, dan ambil antrean dari mana saja.' },
  { icon: 'shield', title: 'Data terlindungi', text: 'Data kependudukan disimpan dengan standar keamanan nasional.' },
]
const counters = [
  { img: '/img/svc1.jpg', title: 'Perekaman foto KTP-el', text: 'Foto, tanda tangan, dan sidik jari untuk KTP-el baru.' },
  { img: '/img/svc2.jpg', title: 'Loket pelayanan', text: 'Serahkan berkas dan konsultasi persyaratan dengan petugas.' },
  { img: '/img/svc3.jpg', title: 'Perekaman biometrik', text: 'Pemindaian iris mata untuk melengkapi data kependudukan.' },
  { img: '/img/svc4.jpg', title: 'Verifikasi data', text: 'Pengecekan dan perbaikan data sebelum dokumen dicetak.' },
]
const faq = [
  { q: 'Apakah mengurus dokumen di Disdukcapil dikenakan biaya?', a: 'Tidak. Seluruh layanan administrasi kependudukan gratis. Jika ada yang meminta bayaran, laporkan melalui SP4N LAPOR!.' },
  { q: 'KTP-el saya hilang, apa yang harus saya lakukan?', a: 'Buat surat keterangan kehilangan di kantor polisi, lalu ajukan penggantian KTP-el lewat Serambi Nusantara atau di loket MPP dengan membawa KK.' },
  { q: 'Bisakah keluarga mewakili pengurusan dokumen?', a: 'Bisa untuk sebagian layanan, dengan surat kuasa dan KTP-el pemberi serta penerima kuasa. Perekaman KTP-el tetap harus dilakukan oleh yang bersangkutan.' },
  { q: 'Berapa lama akta kelahiran selesai?', a: 'Umumnya 1–3 hari kerja setelah berkas dinyatakan lengkap oleh petugas.' },
  { q: 'Bagaimana cara mengaktifkan KTP Digital (IKD)?', a: 'Pasang aplikasi IKD di HP, lalu datang ke loket Disdukcapil di MPP untuk memindai kode QR aktivasi bersama petugas.' },
]
</script>

<template>
  <!-- Hero -->
  <section class="relative isolate overflow-hidden">
    <img src="/img/hero.jpg" alt="" class="absolute inset-0 -z-10 size-full object-cover" />
    <div class="absolute inset-0 -z-10 bg-linear-to-b from-brand-900/55 via-brand-900/92 to-brand-900/97 lg:bg-linear-to-r lg:from-brand-900/92 lg:via-brand-900/78 lg:to-brand-900/10" />
    <div class="wrap pt-36 pb-10 lg:pt-22 lg:pb-40">
      <h1 class="max-w-160 text-[2rem] leading-[1.18] text-white lg:text-[3.25rem]">
        Urus dokumen kependudukan <span class="text-accent">tanpa antre panjang</span>
      </h1>
      <p class="mt-3.5 max-w-145 text-[1.0625rem] text-[#e6f0ea] lg:mt-5 lg:text-xl">
        KTP-el, Kartu Keluarga, akta kelahiran, dan surat pindah bisa diajukan dari rumah lewat Serambi Nusantara, atau langsung di loket Gedung MPP Penajam.
      </p>

      <form role="search" class="mt-6 flex max-w-160 flex-col gap-2.5 rounded-xl bg-white p-2.5 sm:flex-row sm:items-center sm:pl-5 lg:mt-9" @submit.prevent="search()">
        <label for="hero-search" class="sr-only">Cari layanan</label>
        <div class="flex flex-1 items-center gap-3 px-2.5 sm:px-0">
          <BaseIcon name="search" class="text-ink-2" />
          <input id="hero-search" v-model="query" type="search" placeholder="Contoh: KTP hilang"
            class="h-12 w-full bg-transparent text-lg text-ink placeholder:text-[#6b766f] focus:outline-none" />
        </div>
        <button type="submit" class="btn btn-primary">Cari</button>
      </form>

      <div class="mt-4.5 flex flex-wrap items-center gap-2.5">
        <span class="mr-1 text-base text-[#e6f0ea]">Sering dicari:</span>
        <button v-for="p in popular" :key="p" type="button"
          class="inline-flex h-10 items-center rounded-full border border-white/35 bg-white/14 px-4 text-base font-medium text-white hover:bg-white/25 cursor-pointer"
          @click="search(p)">
          {{ p }}
        </button>
      </div>
    </div>
  </section>

  <!-- Quick actions -->
  <div class="relative pt-6 lg:-mt-15 lg:pt-0">
    <div class="wrap">
      <div class="grid rounded-[14px] border border-line bg-white lg:grid-cols-3 lg:shadow-[0_12px_32px_rgba(5,61,34,0.10)]">
        <RouterLink to="/layanan" class="flex items-start gap-4.5 p-5 hover:bg-surface lg:px-7.5 lg:py-7">
          <span class="icon-box"><BaseIcon name="list" /></span>
          <div><h4 class="mb-1 text-lg">Cek persyaratan</h4><p class="text-base leading-normal text-ink-2">Lihat berkas yang perlu disiapkan sebelum datang.</p></div>
        </RouterLink>
        <button type="button" class="flex items-start gap-4.5 border-t border-line p-5 text-left hover:bg-surface cursor-pointer lg:border-t-0 lg:border-l lg:px-7.5 lg:py-7" @click="openSerambi">
          <span class="icon-box"><BaseIcon name="send" /></span>
          <div><h4 class="mb-1 text-lg">Ajukan online</h4><p class="text-base leading-normal text-ink-2">Kirim permohonan lewat Serambi Nusantara, 24 jam.</p></div>
        </button>
        <button type="button" class="flex items-start gap-4.5 border-t border-line p-5 text-left hover:bg-surface cursor-pointer lg:border-t-0 lg:border-l lg:px-7.5 lg:py-7" @click="openSerambi">
          <span class="icon-box"><BaseIcon name="search" /></span>
          <div><h4 class="mb-1 text-lg">Cek status berkas</h4><p class="text-base leading-normal text-ink-2">Pantau permohonan dengan nomor pendaftaran Anda.</p></div>
        </button>
      </div>
    </div>
  </div>

  <!-- Services -->
  <section class="py-14 lg:py-24">
    <div class="wrap">
      <SectionHeading eyebrow="Layanan Disdukcapil" title="Pilih dokumen yang ingin Anda urus" text="Semua layanan administrasi kependudukan tidak dipungut biaya.">
        <RouterLink to="/layanan" class="btn btn-outline self-start md:self-auto">Semua layanan <BaseIcon name="arrow" :size="20" /></RouterLink>
      </SectionHeading>
      <div class="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <ServiceCard v-for="s in featured" :key="s.slug" :service="s" />
      </div>
    </div>
  </section>

  <!-- Steps -->
  <section class="bg-surface py-14 lg:py-24">
    <div class="wrap">
      <SectionHeading eyebrow="Alur pelayanan" title="Empat langkah, dari rumah sampai dokumen jadi" />
      <ol class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        <li v-for="(s, i) in steps" :key="s.title" class="grid grid-cols-[2.75rem_1fr] gap-4 rounded-xl border border-line bg-white p-5 lg:block lg:p-7">
          <span class="flex size-11 items-center justify-center rounded-full bg-brand-800 font-head text-lg font-bold text-white lg:mb-5">{{ i + 1 }}</span>
          <div><h4 class="mb-2 text-[1.1875rem]">{{ s.title }}</h4><p class="text-base leading-normal text-ink-2">{{ s.text }}</p></div>
        </li>
      </ol>
    </div>
  </section>

  <!-- About MPP band -->
  <section class="bg-brand-800 py-14 text-white lg:py-24">
    <div class="wrap">
      <div class="grid items-center gap-7 lg:grid-cols-[35rem_1fr] lg:gap-16">
        <img src="/img/aerial.jpg" alt="Gedung Mal Pelayanan Publik Penajam dari udara" loading="lazy" class="h-55 w-full rounded-[14px] object-cover lg:h-100" />
        <div>
          <div class="eyebrow text-accent!">Mal Pelayanan Publik PPU</div>
          <h2 class="text-[1.625rem] leading-tight text-white lg:text-[2rem]">Kemudahan <span class="text-accent">Layanan Publik</span> dalam Satu Genggaman</h2>
          <p class="mt-4 text-[#dcebe2]">
            Loket Disdukcapil berada satu gedung dengan instansi lain di MPP Penajam. Warga tidak perlu bolak-balik antar kantor untuk mengurus dokumen kependudukan, perizinan usaha, kesehatan, hingga pajak daerah.
          </p>
          <RouterLink to="/profil" class="btn btn-white mt-7">Tentang Disdukcapil <BaseIcon name="arrow" :size="20" /></RouterLink>
        </div>
      </div>
      <div class="mt-8 grid grid-cols-2 border-t border-white/22 lg:mt-16 lg:grid-cols-4">
        <div v-for="(f, i) in facts" :key="f.title" class="pt-6 pr-3 lg:pt-8 lg:pr-7" :class="i % 2 === 1 ? 'border-l border-white/22 pl-4 lg:pl-7' : i > 0 ? 'lg:border-l lg:border-white/22 lg:pl-7' : ''">
          <BaseIcon :name="f.icon" :size="28" class="mb-3.5 text-accent" />
          <h4 class="mb-1.5 text-base text-white lg:text-lg">{{ f.title }}</h4>
          <p class="text-[0.9375rem] leading-normal text-[#cfe3d7] lg:text-base">{{ f.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- At the counter -->
  <section class="py-14 lg:py-24">
    <div class="wrap">
      <SectionHeading eyebrow="Di loket MPP" title="Layanan yang bisa Anda dapatkan langsung" text="Petugas siap membantu warga yang belum terbiasa mengurus dokumen secara online." />
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <figure v-for="c in counters" :key="c.title">
          <img :src="c.img" :alt="c.title" loading="lazy" class="h-57.5 w-full rounded-xl object-cover" />
          <figcaption>
            <h4 class="mt-4 text-[1.1875rem]">{{ c.title }}</h4>
            <p class="mt-1 text-base leading-normal text-ink-2">{{ c.text }}</p>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>

  <!-- News -->
  <section class="bg-surface py-14 lg:py-24">
    <div class="wrap">
      <SectionHeading eyebrow="Berita & pengumuman" title="Kabar terbaru dari Disdukcapil">
        <RouterLink to="/berita" class="btn btn-outline self-start md:self-auto">Lihat semua berita <BaseIcon name="arrow" :size="20" /></RouterLink>
      </SectionHeading>
      <div class="grid gap-6 lg:grid-cols-2 lg:gap-10">
        <article>
          <img :src="news[0].img" :alt="news[0].title" loading="lazy" class="h-52.5 w-full rounded-xl object-cover lg:h-90" />
          <div class="mt-5 flex items-center gap-3.5 text-[0.9375rem] text-ink-2">
            <span class="tag tag-g h-6.5 text-[0.8125rem]">{{ news[0].category }}</span><span>{{ news[0].date }}</span>
          </div>
          <h3 class="mt-2.5 text-xl lg:text-2xl">{{ news[0].title }}</h3>
          <p class="mt-2.5 text-[1.0625rem] text-ink-2">{{ news[0].excerpt }}</p>
        </article>
        <div class="flex flex-col">
          <NewsCard v-for="n in news.slice(1, 4)" :key="n.id" :item="n" layout="row" />
        </div>
      </div>
    </div>
  </section>

  <!-- Help & FAQ -->
  <section class="py-14 lg:py-24">
    <div class="wrap grid gap-8 lg:grid-cols-[27.5rem_1fr] lg:gap-16">
      <div>
        <div class="eyebrow">Butuh bantuan?</div>
        <h2 class="text-[1.625rem] lg:text-[2rem]">Tanya petugas kami</h2>
        <p class="mt-3 text-ink-2">Belum yakin berkas mana yang dibutuhkan? Hubungi kami di jam kerja.</p>
        <div class="mt-7 flex flex-col gap-3.5">
          <a :href="site.whatsappLink" target="_blank" rel="noopener" class="flex items-center gap-4 rounded-xl border border-line px-5 py-4.5 hover:border-brand-800">
            <span class="icon-box size-12"><BaseIcon name="wa" /></span>
            <div><b class="block text-[1.0625rem]">WhatsApp Helpdesk</b><span class="text-base text-ink-2">{{ site.whatsapp }}</span></div>
          </a>
          <a :href="`tel:${site.phone.replace(/\D/g, '')}`" class="flex items-center gap-4 rounded-xl border border-line px-5 py-4.5 hover:border-brand-800">
            <span class="icon-box size-12"><BaseIcon name="phone" /></span>
            <div><b class="block text-[1.0625rem]">Call center</b><span class="text-base text-ink-2">{{ site.phone }}</span></div>
          </a>
          <RouterLink to="/kontak#lokasi" class="flex items-center gap-4 rounded-xl border border-line px-5 py-4.5 hover:border-brand-800">
            <span class="icon-box size-12"><BaseIcon name="pin" /></span>
            <div><b class="block text-[1.0625rem]">Datang langsung</b><span class="text-base text-ink-2">Gedung MPP, Penajam</span></div>
          </RouterLink>
        </div>
      </div>
      <div>
        <h3 class="mb-5 text-[1.375rem]">Pertanyaan yang sering diajukan</h3>
        <FaqAccordion :items="faq" />
      </div>
    </div>
  </section>
</template>
