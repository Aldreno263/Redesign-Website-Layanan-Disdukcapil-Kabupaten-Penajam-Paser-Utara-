import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  { path: '/', name: 'beranda', component: HomeView, meta: { title: 'Beranda' } },
  { path: '/layanan', name: 'layanan', component: () => import('../views/LayananView.vue'), meta: { title: 'Layanan' } },
  { path: '/layanan/:slug', name: 'detail-layanan', component: () => import('../views/DetailLayananView.vue'), meta: { title: 'Detail Layanan' } },
  { path: '/berita', name: 'berita', component: () => import('../views/BeritaView.vue'), meta: { title: 'Berita & Pengumuman' } },
  { path: '/profil', name: 'profil', component: () => import('../views/ProfilView.vue'), meta: { title: 'Profil' } },
  { path: '/kontak', name: 'kontak', component: () => import('../views/KontakView.vue'), meta: { title: 'Kontak & Pengaduan' } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue'), meta: { title: 'Halaman tidak ditemukan' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 96 }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = `${to.meta.title} — Disdukcapil PPU`
})

export default router
