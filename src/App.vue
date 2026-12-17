<script setup>
import AppTopbar from './components/AppTopbar.vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import MobileBottomNav from './components/MobileBottomNav.vue'
import ConfirmModal from './components/ConfirmModal.vue'
</script>

<template>
  <a href="#konten" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
    Lewati ke konten
  </a>
  <AppTopbar />
  <AppHeader />
  <main id="konten" class="pb-20 lg:pb-0">
    <RouterView />
  </main>
  <AppFooter />
  <MobileBottomNav />
  <ConfirmModal />
</template>
