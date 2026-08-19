import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getPokemonByName, getPokemonIndex, type PokemonIndexEntry } from '@/services/pokemonApi'
import type { PokemonDetail } from '@/types/pokemon'

/**
 * Caches everything fetched from pokeapi.co for the session:
 * - `index`: the one-time lightweight name/url list (powers search & pagination).
 * - `detailsCache`: per-Pokémon detail, fetched lazily and never refetched.
 *
 * Kept separate from `usePokemonBrowser` (which owns pagination/search/filter
 * orchestration) so this store stays a plain cache — single responsibility.
 */
export const usePokemonStore = defineStore('pokemon', () => {
  const index = ref<PokemonIndexEntry[]>([])
  const indexLoading = ref(false)
  const indexError = ref<string | null>(null)

  const detailsCache = ref(new Map<string, PokemonDetail>())
  const detailErrors = ref(new Map<string, string>())

  async function loadIndex(force = false): Promise<void> {
    if (index.value.length > 0 && !force) return
    indexLoading.value = true
    indexError.value = null
    try {
      index.value = await getPokemonIndex()
    } catch (error) {
      indexError.value = error instanceof Error ? error.message : 'No se pudo cargar la lista'
    } finally {
      indexLoading.value = false
    }
  }

  async function fetchDetail(name: string): Promise<PokemonDetail | null> {
    const cached = detailsCache.value.get(name)
    if (cached) return cached

    try {
      const detail = await getPokemonByName(name)
      detailsCache.value.set(name, detail)
      detailErrors.value.delete(name)
      return detail
    } catch (error) {
      detailErrors.value.set(
        name,
        error instanceof Error ? error.message : 'No se pudo cargar el pokémon',
      )
      return null
    }
  }

  function getCachedDetail(name: string): PokemonDetail | undefined {
    return detailsCache.value.get(name)
  }

  return {
    index,
    indexLoading,
    indexError,
    detailsCache,
    detailErrors,
    loadIndex,
    fetchDetail,
    getCachedDetail,
  }
})
