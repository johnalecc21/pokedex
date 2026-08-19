<script setup lang="ts">
import { Trash2 } from '@lucide/vue'
import TypeBadge from '@/components/ui/TypeBadge.vue'
import { useSwipeToDelete } from '@/composables/useSwipeToDelete'
import { formatPokemonName, formatPokemonNumber } from '@/utils/formatters'
import { getTypeLightColor } from '@/utils/typeColors'
import type { PokemonSummary } from '@/types/pokemon'

const props = defineProps<{ pokemon: PokemonSummary }>()
const emit = defineEmits<{ remove: [name: string] }>()

const { translateX, onPointerDown, onPointerMove, onPointerUp, close } = useSwipeToDelete()

function remove(): void {
  emit('remove', props.pokemon.name)
}

function handleClick(event: MouseEvent): void {
  if (translateX.value < 0) {
    event.preventDefault()
    close()
  }
}
</script>

<template>
  <div class="relative overflow-hidden rounded-2xl">
    <button
      type="button"
      class="absolute inset-y-0 right-0 flex w-20 items-center justify-center bg-red-500 text-white"
      aria-label="Eliminar de favoritos"
      @click="remove"
    >
      <Trash2 :size="20" />
    </button>

    <RouterLink
      :to="{ name: 'pokemon-detail', params: { name: pokemon.name } }"
      class="relative block touch-pan-y select-none p-4 shadow-sm transition-transform"
      :style="{
        backgroundColor: getTypeLightColor(pokemon.types[0]),
        transform: `translateX(${translateX}px)`,
      }"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @click="handleClick"
    >
      <div class="pr-16">
        <p class="text-xs font-medium text-black/40">{{ formatPokemonNumber(pokemon.id) }}</p>
        <h3 class="truncate text-lg font-bold text-gray-900">
          {{ formatPokemonName(pokemon.name) }}
        </h3>
        <div class="mt-2 flex flex-wrap gap-1.5">
          <TypeBadge v-for="type in pokemon.types" :key="type" :type="type" size="sm" />
        </div>
      </div>
      <img
        v-if="pokemon.sprite"
        :src="pokemon.sprite"
        :alt="pokemon.name"
        loading="lazy"
        class="absolute -bottom-2 -right-3 h-24 w-24 object-contain drop-shadow-md"
      />
    </RouterLink>
  </div>
</template>
