<script setup lang="ts">
import { computed } from 'vue'
import { Heart } from '@lucide/vue'
import TypeBadge from '@/components/ui/TypeBadge.vue'
import { useFavoritesStore } from '@/stores/favorites.store'
import { toSummary } from '@/services/pokemonApi'
import { formatPokemonName, formatPokemonNumber } from '@/utils/formatters'
import { getTypeLightColor } from '@/utils/typeColors'
import type { PokemonDetail } from '@/types/pokemon'

const props = defineProps<{ pokemon: PokemonDetail }>()

const favoritesStore = useFavoritesStore()
const isFavorite = computed(() => favoritesStore.isFavorite(props.pokemon.name))

function toggleFavorite(): void {
  favoritesStore.toggleFavorite(toSummary(props.pokemon))
}
</script>

<template>
  <RouterLink
    :to="{ name: 'pokemon-detail', params: { name: pokemon.name } }"
    class="relative block overflow-hidden rounded-2xl p-4 shadow-sm transition active:scale-[0.98]"
    :style="{ backgroundColor: getTypeLightColor(pokemon.types[0]) }"
  >
    <button
      type="button"
      class="absolute right-3 top-3 z-10 rounded-full bg-white/30 p-1.5 text-white transition hover:scale-110"
      :aria-label="isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'"
      @click.stop.prevent="toggleFavorite"
    >
      <Heart :size="16" :fill="isFavorite ? 'currentColor' : 'none'" />
    </button>

    <div class="relative z-[1] pr-16">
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
</template>
