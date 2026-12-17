import { reactive } from 'vue'

// One shared modal for every link that leaves the site (Serambi Nusantara, SP4N LAPOR!, maps).
const state = reactive({ open: false, url: '', title: '', text: '' })

export function useExternalLink() {
  function confirmLeave(url, title, text = '') {
    Object.assign(state, { open: true, url, title, text })
  }
  function close() {
    state.open = false
  }
  return { state, confirmLeave, close }
}
