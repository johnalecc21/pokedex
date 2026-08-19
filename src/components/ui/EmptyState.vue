<script setup lang="ts">
defineProps<{ title: string; description?: string }>()
</script>

<template>
  <div class="flex flex-1 flex-col items-center justify-center gap-2 px-8 py-12 text-center">
    <div class="mb-2 text-gray-200">
      <slot name="icon" />
    </div>
    <h2 class="text-base font-semibold text-gray-900">{{ title }}</h2>
    <p v-if="description" class="text-sm text-gray-400">{{ description }}</p>
    <div v-if="$slots.action" class="mt-5 w-full max-w-[260px]">
      <slot name="action" />
    </div>
  </div>
</template>
