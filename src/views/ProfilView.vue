<script setup>
import BaseIcon from '../components/BaseIcon.vue'
import PageHeader from '../components/PageHeader.vue'
import SectionHeading from '../components/SectionHeading.vue'

const misi = [
  'Meningkatkan kualitas pelayanan pendaftaran penduduk dan pencatatan sipil.',
  'Mewujudkan data kependudukan yang akurat dan terintegrasi.',
  'Memperluas layanan online dan jemput bola hingga ke desa.',
  'Meningkatkan kesadaran warga untuk memiliki dokumen kependudukan.',
]
const tasks = [
  { icon: 'idcard', title: 'Pendaftaran penduduk', text: 'KTP-el, Kartu Keluarga, dan surat pindah datang.' },
  { icon: 'file', title: 'Pencatatan sipil', text: 'Akta kelahiran, kematian, perkawinan, dan perceraian.' },
  { icon: 'network', title: 'Pengelolaan data', text: 'Pemanfaatan data kependudukan untuk instansi dan layanan publik.' },
]
// Official names are placeholders: to be filled by the admin through the CMS.
const bidang = [
  'Bidang Pelayanan Pendaftaran Penduduk',
  'Bidang Pelayanan Pencatatan Sipil',
  'Bidang Pengelolaan Informasi Adminduk',
  'Bidang Pemanfaatan Data & Inovasi',
]
</script>

<template>
  <PageHeader
    title="Profil Disdukcapil PPU"
    lead="Dinas Kependudukan dan Pencatatan Sipil Kabupaten Penajam Paser Utara melayani pendaftaran penduduk dan pencatatan sipil bagi seluruh warga."
    :crumbs="[{ label: 'Profil' }]"
  />

  <section class="py-12 lg:py-16">
    <div class="wrap grid gap-6 lg:grid-cols-2">
      <div class="card border-brand-100 bg-brand-50">
        <div class="eyebrow">Visi</div>
        <p class="font-head text-xl leading-[1.45] font-semibold text-brand-800 lg:text-2xl">
          “Terwujudnya pelayanan administrasi kependudukan yang cepat, tepat, dan akurat bagi seluruh masyarakat Penajam Paser Utara.”
        </p>
      </div>
      <div class="card">
        <div class="eyebrow">Misi</div>
        <ol class="flex list-decimal flex-col gap-2.5 pl-6 text-[1.0625rem] text-ink-2">
          <li v-for="m in misi" :key="m">{{ m }}</li>
        </ol>
      </div>
    </div>
  </section>

  <section class="bg-surface py-14 lg:py-24">
    <div class="wrap">
      <SectionHeading eyebrow="Tugas & fungsi" title="Apa yang kami kerjakan" />
      <div class="grid gap-3.5 md:grid-cols-3 lg:gap-6">
        <div v-for="t in tasks" :key="t.title" class="grid grid-cols-[2.75rem_1fr] gap-4 rounded-xl border border-line bg-white p-5 md:block lg:p-7">
          <span class="icon-box size-11 md:mb-4.5 md:size-13"><BaseIcon :name="t.icon" /></span>
          <div><h4 class="mb-2 text-[1.1875rem]">{{ t.title }}</h4><p class="text-base leading-normal text-ink-2">{{ t.text }}</p></div>
        </div>
      </div>
    </div>
  </section>

  <section class="py-14 lg:py-24">
    <div class="wrap">
      <SectionHeading eyebrow="Struktur organisasi" title="Susunan pejabat" text="Nama pejabat diperbarui oleh admin melalui CMS." />
      <div class="flex flex-col items-center">
        <div class="w-55 rounded-[10px] border border-brand-800 bg-brand-800 px-5 py-4 text-center lg:w-65">
          <b class="block font-head text-base text-white">Kepala Dinas</b><span class="text-[0.9375rem] text-brand-100">Nama Pejabat</span>
        </div>
        <div class="h-8 w-0.5 bg-[#b9c6be]" />
        <div class="w-55 rounded-[10px] border border-line bg-white px-5 py-4 text-center lg:w-65">
          <b class="block font-head text-base">Sekretaris</b><span class="text-[0.9375rem] text-ink-2">Nama Pejabat</span>
        </div>
        <div class="h-8 w-0.5 bg-[#b9c6be]" />
        <div class="grid w-full grid-cols-2 gap-3 border-t-2 border-[#b9c6be] pt-8 lg:grid-cols-4 lg:gap-5">
          <div v-for="b in bidang" :key="b" class="rounded-[10px] border border-line bg-white p-3 text-center lg:px-5 lg:py-4">
            <b class="block font-head text-[0.9375rem] lg:text-base">{{ b }}</b><span class="text-sm text-ink-2 lg:text-[0.9375rem]">Nama Pejabat</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="bg-brand-800 py-12 text-white lg:py-18">
    <div class="wrap flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
      <div>
        <h2 class="text-2xl text-white lg:text-[1.75rem]">Kantor kami ada di Gedung MPP Penajam</h2>
        <p class="mt-2 text-[#dcebe2]">Satu gedung dengan instansi pelayanan publik lainnya.</p>
      </div>
      <RouterLink to="/kontak#lokasi" class="btn btn-white"><BaseIcon name="pin" :size="20" /> Lihat lokasi &amp; kontak</RouterLink>
    </div>
  </section>
</template>
