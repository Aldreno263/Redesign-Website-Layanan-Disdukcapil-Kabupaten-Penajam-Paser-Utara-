<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  text: { type: String, default: '' },
})
</script>

<template>
  <div class="mb-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between lg:mb-10">
    <div>
      <div v-if="eyebrow" class="eyebrow">{{ eyebrow }}</div>
      <h2 class="text-[1.625rem] leading-tight lg:text-[2rem]">{{ title }}</h2>
      <p v-if="text" class="mt-2.5 max-w-155 text-[1.0625rem] text-ink-2 lg:text-lg">{{ text }}</p>
    </div>
    <slot />
  </div>
</template>
