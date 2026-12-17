<script setup>
import { computed } from 'vue'
import { icons } from '../data/icons'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: Number, default: 24 },
  strokeWidth: { type: Number, default: 2 },
})

const paths = computed(() => icons[props.name] ?? '')
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="flex-none"
    aria-hidden="true"
    v-html="paths"
  />
</template>
