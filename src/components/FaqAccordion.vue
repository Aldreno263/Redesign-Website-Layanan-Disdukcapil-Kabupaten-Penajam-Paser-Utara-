<script setup>
import { ref, useId } from 'vue'
import BaseIcon from './BaseIcon.vue'

defineProps({
  items: { type: Array, required: true },
})

const uid = useId()
const openIndex = ref(0)
const toggle = (i) => (openIndex.value = openIndex.value === i ? -1 : i)
</script>

<template>
  <div class="flex flex-col border-t border-line">
    <div v-for="(item, i) in items" :key="item.q" class="border-b border-line">
      <h3 class="text-base">
        <button
          type="button"
          class="flex w-full items-center justify-between gap-5 py-5.5 text-left font-body text-[1.0625rem] font-semibold cursor-pointer lg:text-[1.1875rem]"
          :class="openIndex === i ? 'text-brand-800' : 'text-ink'"
          :aria-expanded="openIndex === i"
          :aria-controls="`${uid}-${i}`"
          @click="toggle(i)"
        >
          {{ item.q }}
          <BaseIcon name="down" class="transition-transform" :class="openIndex === i ? 'rotate-180' : ''" />
        </button>
      </h3>
      <p v-show="openIndex === i" :id="`${uid}-${i}`" class="-mt-2 pb-5.5 text-[1.0625rem] text-ink-2">
        {{ item.a }}
      </p>
    </div>
  </div>
</template>
