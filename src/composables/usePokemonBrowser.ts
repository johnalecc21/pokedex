import { computed, ref, watch } from 'vue'
import { usePokemonStore } from '@/stores/pokemon.store'
import type { PokemonDetail, PokemonTypeName } from '@/types/pokemon'

const PAGE_SIZE = 20
// Safety cap per loadMore() call so a rare type filter can't trigger an
// unbounded burst of detail requests in one go — scrolling again resumes.
const MAX_SCANNED_PER_CALL = 200

/**
 * Orchestrates browsing the Pokémon index: pagination, client-side search
 * (by name) and client-side type filtering, fetching only the Pokémon
 * details actually needed to render the current page (see README for why).
 */
export function usePokemonBrowser() {
  const pokemonStore = usePokemonStore()

  const searchQuery = ref('')
  const selectedTypes = ref<PokemonTypeName[]>([])

  const items = ref<PokemonDetail[]>([])
  const loading = ref(false)
  const initialLoading = ref(false)
  const error = ref<string | null>(null)
  const cursor = ref(0)
  const hasMore = ref(true)

  const sourceList = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()
    if (!query) return pokemonStore.index
    return pokemonStore.index.filter((entry) => entry.name.includes(query))
  })

  function matchesTypeFilter(detail: PokemonDetail): boolean {
    if (selectedTypes.value.length === 0) return true
    return detail.types.some((type) => selectedTypes.value.includes(type))
  }

  function reset(): void {
    items.value = []
    cursor.value = 0
    hasMore.value = true
    error.value = null
  }

  async function loadMore(): Promise<void> {
    if (loading.value || !hasMore.value) return
    loading.value = true
    error.value = null

    try {
      const source = sourceList.value
      const collected: PokemonDetail[] = []
      let scanned = 0

      while (
        collected.length < PAGE_SIZE &&
        cursor.value < source.length &&
        scanned < MAX_SCANNED_PER_CALL
      ) {
        const batch = source.slice(cursor.value, cursor.value + PAGE_SIZE)
        cursor.value += batch.length
        scanned += batch.length

        const details = await Promise.all(batch.map((entry) => pokemonStore.fetchDetail(entry.name)))
        for (const detail of details) {
          if (detail && matchesTypeFilter(detail)) collected.push(detail)
        }
      }

      items.value.push(...collected)
      hasMore.value = cursor.value < source.length
    } catch (caught) {
      error.value = caught instanceof Error ? caught.message : 'No se pudo cargar la lista'
    } finally {
      loading.value = false
    }
  }

  async function init(): Promise<void> {
    initialLoading.value = true
    await pokemonStore.loadIndex()
    if (pokemonStore.indexError) {
      error.value = pokemonStore.indexError
      initialLoading.value = false
      return
    }
    reset()
    await loadMore()
    initialLoading.value = false
  }

  async function retry(): Promise<void> {
    if (pokemonStore.index.length === 0) {
      await init()
    } else {
      reset()
      await loadMore()
    }
  }

  watch([searchQuery, selectedTypes], () => {
    reset()
    void loadMore()
  })

  return {
    searchQuery,
    selectedTypes,
    items,
    loading,
    initialLoading,
    error,
    hasMore,
    init,
    loadMore,
    retry,
  }
}
