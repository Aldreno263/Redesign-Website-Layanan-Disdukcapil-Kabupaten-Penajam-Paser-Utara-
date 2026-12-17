<script setup>
import { computed, reactive, ref } from 'vue'
import BaseIcon from './BaseIcon.vue'
import { services } from '../data/layanan'

const MAX_FILE = 2 * 1024 * 1024
const empty = () => ({ nama: '', wa: '', layanan: '', pesan: '', file: null })

const form = reactive(empty())
const errors = reactive({})
const touched = reactive({})
const sending = ref(false)
const ticket = ref('')

const rules = {
  nama: (v) => (v.trim().length < 3 ? 'Isi nama lengkap, minimal 3 huruf.' : ''),
  wa: (v) => (/^(\+62|62|0)8\d{7,11}$/.test(v.replace(/[\s-]/g, '')) ? '' : 'Nomor WhatsApp tidak valid. Contoh: 0812 3456 7890.'),
  layanan: (v) => (v ? '' : 'Pilih layanan yang terkait.'),
  pesan: (v) => {
    if (v.trim().length < 20) return 'Ceritakan kendala Anda, minimal 20 karakter.'
    if (/\d{16}/.test(v.replace(/[\s.-]/g, ''))) return 'Jangan tulis NIK atau nomor KK di pesan. Petugas akan menanyakannya lewat WhatsApp.'
    return ''
  },
  file: (f) => {
    if (!f) return ''
    if (!/^(image\/(jpeg|png)|application\/pdf)$/.test(f.type)) return 'Lampiran harus JPG, PNG, atau PDF.'
    if (f.size > MAX_FILE) return 'Ukuran lampiran maksimal 2 MB.'
    return ''
  },
}

function validate(field) {
  errors[field] = rules[field](form[field])
}
function blur(field) {
  touched[field] = true
  validate(field)
}

const pesanCount = computed(() => form.pesan.trim().length)

function onFile(e) {
  form.file = e.target.files[0] || null
  touched.file = true
  validate('file')
}

async function submit() {
  Object.keys(rules).forEach((f) => { touched[f] = true; validate(f) })
  const firstError = Object.keys(rules).find((f) => errors[f])
  if (firstError) {
    document.getElementById(`f-${firstError}`)?.focus()
    return
  }
  sending.value = true
  // shortcut: no backend yet, the ticket is generated locally; wire this to the complaint API when it exists.
  await new Promise((r) => setTimeout(r, 900))
  ticket.value = `ADU-${Date.now().toString().slice(-8)}`
  sending.value = false
}

function reset() {
  Object.assign(form, empty())
  Object.keys(errors).forEach((k) => delete errors[k])
  Object.keys(touched).forEach((k) => delete touched[k])
  ticket.value = ''
}

const inputClass = (field) => (touched[field] && errors[field] ? 'border-danger! focus:border-danger!' : '')
</script>

<template>
  <div class="card p-5 sm:p-8">
    <div v-if="ticket" class="flex flex-col items-start gap-4" role="status">
      <span class="icon-box"><BaseIcon name="ccheck" :size="28" /></span>
      <h3 class="text-2xl">Pengaduan terkirim</h3>
      <p class="text-ink-2">
        Terima kasih, {{ form.nama.trim() }}. Nomor tiket Anda
        <b class="font-head text-ink">{{ ticket }}</b>. Petugas akan membalas ke WhatsApp
        <b class="text-ink">{{ form.wa }}</b> paling lambat 3 hari kerja.
      </p>
      <button type="button" class="btn btn-outline" @click="reset">Kirim pengaduan lain</button>
    </div>

    <form v-else class="flex flex-col gap-5.5" novalidate @submit.prevent="submit">
      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label for="f-nama" class="mb-2 block text-[1.0625rem] font-semibold">Nama lengkap</label>
          <input id="f-nama" v-model="form.nama" type="text" autocomplete="name" placeholder="Contoh: Siti Aminah"
            class="field-input" :class="inputClass('nama')" :aria-invalid="!!(touched.nama && errors.nama)"
            aria-describedby="e-nama" @blur="blur('nama')" @input="touched.nama && validate('nama')" />
          <p v-if="touched.nama && errors.nama" id="e-nama" class="mt-1.5 flex items-center gap-1.5 text-[0.9375rem] text-danger">
            <BaseIcon name="alert" :size="16" />{{ errors.nama }}
          </p>
        </div>
        <div>
          <label for="f-wa" class="mb-2 block text-[1.0625rem] font-semibold">Nomor WhatsApp</label>
          <input id="f-wa" v-model="form.wa" type="tel" inputmode="tel" autocomplete="tel" placeholder="08xx xxxx xxxx"
            class="field-input" :class="inputClass('wa')" :aria-invalid="!!(touched.wa && errors.wa)"
            aria-describedby="e-wa" @blur="blur('wa')" @input="touched.wa && validate('wa')" />
          <p v-if="touched.wa && errors.wa" id="e-wa" class="mt-1.5 flex items-center gap-1.5 text-[0.9375rem] text-danger">
            <BaseIcon name="alert" :size="16" />{{ errors.wa }}
          </p>
          <p v-else id="e-wa" class="mt-1.5 text-[0.9375rem] text-ink-2">Balasan dikirim ke nomor ini.</p>
        </div>
      </div>

      <div>
        <label for="f-layanan" class="mb-2 block text-[1.0625rem] font-semibold">Layanan terkait</label>
        <select id="f-layanan" v-model="form.layanan" class="field-input cursor-pointer" :class="[inputClass('layanan'), !form.layanan && 'text-[#6b766f]']"
          :aria-invalid="!!(touched.layanan && errors.layanan)" aria-describedby="e-layanan" @blur="blur('layanan')" @change="validate('layanan')">
          <option value="" disabled>Pilih layanan</option>
          <option v-for="s in services" :key="s.slug" :value="s.name" class="text-ink">{{ s.name }}</option>
          <option value="Lainnya" class="text-ink">Lainnya</option>
        </select>
        <p v-if="touched.layanan && errors.layanan" id="e-layanan" class="mt-1.5 flex items-center gap-1.5 text-[0.9375rem] text-danger">
          <BaseIcon name="alert" :size="16" />{{ errors.layanan }}
        </p>
      </div>

      <div>
        <label for="f-pesan" class="mb-2 block text-[1.0625rem] font-semibold">Isi pesan</label>
        <textarea id="f-pesan" v-model="form.pesan" rows="5" maxlength="1000" placeholder="Ceritakan kendala Anda…"
          class="field-input h-auto py-4" :class="inputClass('pesan')" :aria-invalid="!!(touched.pesan && errors.pesan)"
          aria-describedby="e-pesan" @blur="blur('pesan')" @input="touched.pesan && validate('pesan')" />
        <div class="mt-1.5 flex justify-between gap-4 text-[0.9375rem]">
          <p v-if="touched.pesan && errors.pesan" id="e-pesan" class="flex items-center gap-1.5 text-danger">
            <BaseIcon name="alert" :size="16" class="self-start mt-1" />{{ errors.pesan }}
          </p>
          <span v-else />
          <span class="flex-none text-ink-2">{{ pesanCount }}/1000</span>
        </div>
      </div>

      <div>
        <span class="mb-2 block text-[1.0625rem] font-semibold">Lampiran (opsional)</span>
        <label for="f-file"
          class="flex h-14 cursor-pointer items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-dashed border-[#b9c6be] px-4 font-semibold text-brand-800 hover:bg-brand-50"
          :class="touched.file && errors.file ? 'border-danger' : ''">
          <BaseIcon name="upload" :size="20" />
          <span class="truncate">{{ form.file ? form.file.name : 'Pilih foto atau berkas' }}</span>
        </label>
        <input id="f-file" type="file" accept=".jpg,.jpeg,.png,.pdf" class="sr-only" @change="onFile" />
        <p v-if="touched.file && errors.file" class="mt-1.5 flex items-center gap-1.5 text-[0.9375rem] text-danger">
          <BaseIcon name="alert" :size="16" />{{ errors.file }}
        </p>
        <p v-else class="mt-1.5 text-[0.9375rem] text-ink-2">JPG, PNG, atau PDF, maksimal 2 MB.</p>
      </div>

      <button type="submit" class="btn btn-primary w-full" :disabled="sending">
        <BaseIcon name="send" :size="20" />{{ sending ? 'Mengirim…' : 'Kirim pengaduan' }}
      </button>
    </form>
  </div>
</template>
