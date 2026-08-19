<script setup lang="ts">
import PokeballIcon from '@/components/ui/PokeballIcon.vue'

withDefaults(defineProps<{ label?: string; size?: number }>(), { label: '', size: 64 })
</script>

<template>
  <div class="flex flex-col items-center gap-4" role="status" aria-live="polite">
    <div class="animate-pokeball-spin">
      <PokeballIcon :size="size" />
    </div>
    <p v-if="label" class="text-sm text-gray-400">{{ label }}</p>
    <span class="sr-only">Cargando</span>
  </div>
</template>
