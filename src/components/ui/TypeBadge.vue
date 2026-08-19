<script setup lang="ts">
import type { PokemonTypeName } from '@/types/pokemon'
import { getTypeBaseColor, getTypeLabel } from '@/utils/typeColors'

withDefaults(defineProps<{ type: PokemonTypeName; size?: 'sm' | 'md' }>(), { size: 'md' })
</script>

<template>
  <span
    class="inline-flex items-center gap-1 rounded-full font-medium text-white"
    :class="size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-3 py-1 text-xs'"
    :style="{ backgroundColor: getTypeBaseColor(type) }"
  >
    {{ getTypeLabel(type) }}
  </span>
</template>
