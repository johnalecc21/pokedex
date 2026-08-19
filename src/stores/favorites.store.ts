import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { PokemonSummary } from '@/types/pokemon'

/**
 * Favorites persisted to localStorage (see main.ts pinia-plugin-persistedstate
 * setup) — per the brief, favorites don't need a backend, just client persistence.
 * Stores the already-fetched summary so the Favorites view never re-hits the API.
 */
export const useFavoritesStore = defineStore(
  'favorites',
  () => {
    const favorites = ref<PokemonSummary[]>([])

    const favoriteNames = computed(() => new Set(favorites.value.map((p) => p.name)))

    function isFavorite(name: string): boolean {
      return favoriteNames.value.has(name)
    }

    function addFavorite(pokemon: PokemonSummary): void {
      if (isFavorite(pokemon.name)) return
      favorites.value.push(pokemon)
    }

    function removeFavorite(name: string): void {
      favorites.value = favorites.value.filter((p) => p.name !== name)
    }

    function toggleFavorite(pokemon: PokemonSummary): void {
      if (isFavorite(pokemon.name)) {
        removeFavorite(pokemon.name)
      } else {
        addFavorite(pokemon)
      }
    }

    return { favorites, isFavorite, addFavorite, removeFavorite, toggleFavorite }
  },
  {
    persist: true,
  },
)
