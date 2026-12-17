<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import BaseIcon from './BaseIcon.vue'
import { useExternalLink } from '../composables/useExternalLink'

const { state, close } = useExternalLink()
const dialog = ref(null)
let returnFocus = null

const onKey = (e) => e.key === 'Escape' && close()
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

watch(() => state.open, async (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
  window[open ? 'addEventListener' : 'removeEventListener']('keydown', onKey)
  if (!open) {
    returnFocus?.focus()
    return
  }
  returnFocus = document.activeElement
  await nextTick()
  dialog.value?.querySelector('[data-autofocus]')?.focus()
})

function go() {
  window.open(state.url, '_blank', 'noopener')
  close()
}
</script>

<template>
  <Transition
    enter-active-class="transition duration-200"
    enter-from-class="opacity-0"
    leave-active-class="transition duration-150"
    leave-to-class="opacity-0"
  >
    <div
      v-if="state.open"
      class="fixed inset-0 z-50 flex items-end justify-center bg-brand-900/60 p-4 sm:items-center"
      @click.self="close"
    >
      <div
        ref="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        class="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
      >
        <div class="flex items-start justify-between gap-4">
          <span class="icon-box"><BaseIcon name="ext" /></span>
          <button type="button" class="rounded-lg p-2 text-ink-2 hover:bg-surface cursor-pointer" aria-label="Tutup" @click="close">
            <BaseIcon name="close" />
          </button>
        </div>
        <h2 id="modal-title" class="mt-5 text-2xl">{{ state.title }}</h2>
        <p v-if="state.text" class="mt-3 text-ink-2">{{ state.text }}</p>
        <p class="mt-4 break-all rounded-lg bg-surface px-4 py-3 text-base text-ink-2">{{ state.url }}</p>
        <div class="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" class="btn btn-outline" @click="close">Batal</button>
          <button type="button" class="btn btn-primary" data-autofocus @click="go">
            Lanjutkan <BaseIcon name="ext" :size="20" />
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>
