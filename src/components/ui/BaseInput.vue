<script setup lang="ts">
withDefaults(defineProps<{ placeholder?: string }>(), { placeholder: '' })
const model = defineModel<string>({ default: '' })
</script>

<template>
  <div class="relative flex items-center">
    <span class="pointer-events-none absolute left-3.5 text-gray-400">
      <slot name="prefix" />
    </span>
    <input
      v-model="model"
      type="text"
      :placeholder="placeholder"
      class="h-11 w-full rounded-xl bg-gray-100 pr-10 pl-10 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand/40"
    />
    <span class="absolute right-3.5 text-gray-400">
      <slot name="suffix" />
    </span>
  </div>
</template>
