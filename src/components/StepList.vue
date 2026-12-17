<script setup>
defineProps({
  steps: { type: Array, required: true },
})
</script>

<template>
  <ol class="flex flex-col">
    <li v-for="(step, i) in steps" :key="step.title" class="relative grid grid-cols-[2.75rem_1fr] gap-5 pb-7 last:pb-0">
      <span
        v-if="i < steps.length - 1"
        class="absolute top-11 bottom-0 left-5.25 w-0.5 bg-brand-100"
        aria-hidden="true"
      />
      <span class="relative flex size-11 items-center justify-center rounded-full bg-brand-800 font-head text-lg font-bold text-white">
        {{ i + 1 }}
      </span>
      <div>
        <h4 class="pt-2 text-[1.1875rem]">{{ step.title }}</h4>
        <p class="mt-1 text-[1.0625rem] text-ink-2">{{ step.text }}</p>
      </div>
    </li>
  </ol>
</template>
