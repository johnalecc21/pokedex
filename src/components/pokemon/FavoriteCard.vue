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
      class="absolute inset-y-0 right-0 flex w-20 items-center justify-center bg-red-500 text-white md:hidden"
      aria-label="Eliminar de favoritos"
      @click="remove"
    >
      <Trash2 :size="20" />
    </button>

    <!-- Swiping to reveal delete isn't a discoverable desktop pattern, so md+
         gets an always-visible corner button instead (mobile keeps the swipe). -->
    <button
      type="button"
      class="absolute right-3 top-3 z-10 hidden rounded-full bg-white/70 p-1.5 text-gray-500 transition hover:bg-red-500 hover:text-white md:flex"
      aria-label="Eliminar de favoritos"
      @click="remove"
    >
      <Trash2 :size="16" />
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
