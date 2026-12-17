// Requirements follow general Dukcapil rules, not official PPU data: verify with the office before launch.
export const categories = ['Identitas', 'Akta & Pencatatan Sipil', 'Pindah Datang']

const onlineFlow = (name) => [
  { title: 'Masuk ke Serambi Nusantara', text: 'Daftar atau masuk menggunakan NIK dan nomor HP yang aktif.' },
  { title: `Pilih “${name}” dan isi data`, text: 'Isi data sesuai dokumen asli agar tidak perlu perbaikan.' },
  { title: 'Unggah berkas', text: 'Unggah foto dokumen persyaratan. Pastikan tulisan terbaca dengan jelas.' },
  { title: 'Tunggu verifikasi petugas', text: 'Status permohonan dikirim lewat WhatsApp atau bisa dicek di portal.' },
  { title: 'Terima dokumen', text: 'Unduh dokumen digital, atau ambil di loket saat ada pemberitahuan.' },
]

const counterFlow = [
  { title: 'Siapkan berkas', text: 'Bawa dokumen asli dan fotokopinya sesuai daftar persyaratan.' },
  { title: 'Ambil nomor antrean', text: 'Ambil antrean di Gedung MPP Penajam pada jam layanan.' },
  { title: 'Serahkan berkas di loket', text: 'Petugas memeriksa berkas dan menjelaskan bila ada yang kurang.' },
  { title: 'Terima dokumen', text: 'Dokumen diserahkan langsung atau diambil sesuai jadwal dari petugas.' },
]

export const services = [
  {
    slug: 'ktp-elektronik', name: 'KTP Elektronik', icon: 'idcard', category: 'Identitas', online: true,
    short: 'Rekam dan cetak KTP-el baru, ganti karena rusak atau hilang, dan perubahan data.',
    lead: 'KTP-el wajib dimiliki warga berusia 17 tahun ke atas atau yang sudah/pernah menikah.',
    time: '1–3 hari kerja',
    requirements: [
      { title: 'Kartu Keluarga (KK)', text: 'KK yang memuat nama pemohon.' },
      { title: 'Surat kehilangan dari kepolisian', text: 'Khusus penggantian KTP-el yang hilang.' },
      { title: 'KTP-el lama', text: 'Khusus penggantian karena rusak atau perubahan data.' },
    ],
  },
  {
    slug: 'kartu-keluarga', name: 'Kartu Keluarga', icon: 'users', category: 'Identitas', online: true,
    short: 'Buat KK baru, tambah atau kurangi anggota keluarga, dan perbaikan data KK.',
    lead: 'KK memuat susunan dan hubungan dalam keluarga. Perbarui setiap ada perubahan anggota.',
    time: '1–3 hari kerja',
    requirements: [
      { title: 'KK lama', text: 'Untuk perubahan atau penambahan anggota keluarga.' },
      { title: 'Buku nikah / akta perkawinan', text: 'Untuk pembuatan KK baru setelah menikah.' },
      { title: 'Dokumen pendukung perubahan', text: 'Misalnya akta kelahiran, akta kematian, atau surat pindah.' },
      { title: 'Formulir F-1.01', text: 'Tersedia di loket atau bisa diunduh di halaman ini.' },
    ],
  },
  {
    slug: 'akta-kelahiran', name: 'Akta Kelahiran', icon: 'baby', category: 'Akta & Pencatatan Sipil', online: true,
    short: 'Penerbitan akta kelahiran anak, termasuk pencatatan kelahiran yang terlambat.',
    lead: 'Akta kelahiran adalah bukti sah status dan identitas anak. Ajukan paling lambat 60 hari setelah kelahiran agar prosesnya lebih mudah.',
    time: '1–3 hari kerja',
    form: 'F-2.01',
    requirements: [
      { title: 'Surat keterangan lahir', text: 'Dari rumah sakit, puskesmas, bidan, atau kepala desa/lurah.' },
      { title: 'Kartu Keluarga (KK)', text: 'KK tempat anak akan didaftarkan.' },
      { title: 'KTP-el kedua orang tua', text: 'Foto atau pindaian yang jelas dan masih berlaku.' },
      { title: 'Buku nikah / akta perkawinan orang tua', text: 'Jika belum ada, isi Surat Pernyataan Tanggung Jawab Mutlak (SPTJM).' },
      { title: 'Formulir F-2.01', text: 'Tersedia di loket atau bisa diunduh di halaman ini.' },
    ],
    faq: [
      { q: 'Anak saya sudah berusia lebih dari 60 hari, apakah masih bisa?', a: 'Bisa. Pencatatan tetap dilayani, petugas akan menjelaskan berkas tambahan yang diperlukan.' },
      { q: 'Apakah akta yang dicetak sendiri sah?', a: 'Sah. Akta berformat PDF memiliki kode QR yang bisa diperiksa keasliannya, dan boleh dicetak di kertas HVS A4.' },
      { q: 'Siapa yang boleh mengajukan?', a: 'Orang tua anak, atau anggota keluarga lain dengan surat kuasa.' },
    ],
  },
  {
    slug: 'akta-kematian', name: 'Akta Kematian', icon: 'scroll', category: 'Akta & Pencatatan Sipil', online: true,
    short: 'Pencatatan kematian anggota keluarga sekaligus pembaruan data Kartu Keluarga.',
    lead: 'Laporkan kematian anggota keluarga agar data kependudukan dan KK diperbarui.',
    time: '1–3 hari kerja',
    requirements: [
      { title: 'Surat keterangan kematian', text: 'Dari rumah sakit, puskesmas, atau kepala desa/lurah.' },
      { title: 'Kartu Keluarga (KK)', text: 'KK tempat almarhum terdaftar.' },
      { title: 'KTP-el almarhum', text: 'Diserahkan untuk dinonaktifkan.' },
      { title: 'KTP-el pelapor', text: 'Anggota keluarga yang melaporkan.' },
    ],
  },
  {
    slug: 'akta-perkawinan', name: 'Akta Perkawinan', icon: 'heart', category: 'Akta & Pencatatan Sipil', online: false,
    short: 'Pencatatan perkawinan bagi warga non-Muslim dan perubahan status di KK.',
    lead: 'Pencatatan perkawinan bagi warga non-Muslim dilakukan di Disdukcapil setelah pemberkatan.',
    time: '1–3 hari kerja',
    requirements: [
      { title: 'Surat perkawinan dari pemuka agama', text: 'Asli dan fotokopi.' },
      { title: 'KTP-el dan KK kedua mempelai', text: 'Masih berlaku.' },
      { title: 'Pas foto berdampingan', text: 'Ukuran 4x6, latar belakang merah.' },
      { title: 'Dua orang saksi', text: 'Membawa KTP-el masing-masing.' },
    ],
  },
  {
    slug: 'surat-pindah', name: 'Surat Pindah & Datang', icon: 'truck', category: 'Pindah Datang', online: true,
    short: 'Surat keterangan pindah antar desa, kecamatan, maupun antar kabupaten/kota.',
    lead: 'Urus surat pindah sebelum berpindah domisili agar data di tempat baru langsung tercatat.',
    time: '1–3 hari kerja',
    requirements: [
      { title: 'Kartu Keluarga (KK)', text: 'KK asal pemohon.' },
      { title: 'KTP-el anggota yang pindah', text: 'Semua anggota keluarga yang ikut pindah.' },
      { title: 'Alamat tujuan lengkap', text: 'Termasuk RT/RW, desa/kelurahan, dan kecamatan.' },
    ],
  },
  {
    slug: 'ktp-digital', name: 'KTP Digital (IKD)', icon: 'qr', category: 'Identitas', online: false,
    short: 'Aktivasi Identitas Kependudukan Digital di HP, dibantu petugas di loket MPP.',
    lead: 'Identitas Kependudukan Digital (IKD) adalah KTP di aplikasi HP. Aktivasi pertama dibantu petugas.',
    time: 'Selesai di tempat',
    requirements: [
      { title: 'HP Android atau iPhone', text: 'Dengan aplikasi IKD terpasang dan kuota internet.' },
      { title: 'KTP-el', text: 'Sudah rekam dan cetak.' },
      { title: 'Email dan nomor HP aktif', text: 'Untuk menerima kode verifikasi.' },
    ],
  },
  {
    slug: 'legalisir', name: 'Legalisir Dokumen', icon: 'stamp', category: 'Akta & Pencatatan Sipil', online: false,
    short: 'Pengesahan salinan KK dan akta untuk keperluan sekolah, kerja, atau bank.',
    lead: 'Legalisir salinan dokumen kependudukan untuk keperluan administrasi.',
    time: 'Selesai di tempat',
    requirements: [
      { title: 'Dokumen asli', text: 'KK atau akta yang akan dilegalisir.' },
      { title: 'Fotokopi dokumen', text: 'Sesuai jumlah yang dibutuhkan.' },
    ],
  },
]

export function getService(slug) {
  const s = services.find((x) => x.slug === slug)
  if (!s) return null
  return { ...s, steps: s.online ? onlineFlow(s.name) : counterFlow }
}
