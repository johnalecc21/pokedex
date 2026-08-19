<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { Search, SlidersHorizontal } from '@lucide/vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import PokemonList from '@/components/pokemon/PokemonList.vue'
import FilterModal from '@/components/pokemon/FilterModal.vue'
import { usePokemonBrowser } from '@/composables/usePokemonBrowser'
import type { PokemonTypeName } from '@/types/pokemon'

const {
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
} = usePokemonBrowser()

const filterOpen = ref(false)

onMounted(() => {
  void init()
})

function clearFilters(): void {
  selectedTypes.value = []
}

function applyFilters(types: PokemonTypeName[]): void {
  selectedTypes.value = types
}

const resultsLabel = computed(() => {
  const hasQuery = searchQuery.value.trim().length > 0
  const hasFilter = selectedTypes.value.length > 0
  if (!hasQuery && !hasFilter) return null
  const count = items.value.length
  return `Se han encontrado ${count} resultado${count === 1 ? '' : 's'}`
})
</script>

<template>
  <div class="flex flex-1 flex-col">
    <header class="sticky top-0 z-20 bg-white px-4 pb-3 pt-5 md:px-6 md:pt-6">
      <div class="mx-auto max-w-7xl">
        <h1 class="mb-3 text-xl font-bold text-gray-900 md:text-2xl">Pokedex</h1>
        <div class="flex items-center gap-2">
          <div class="flex-1 md:max-w-sm">
            <BaseInput v-model="searchQuery" placeholder="Buscar Pokémon...">
              <template #prefix><Search :size="18" /></template>
            </BaseInput>
          </div>
          <button
            type="button"
            aria-label="Filtrar"
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-500 transition-colors"
            :class="{ '!bg-brand text-white': selectedTypes.length > 0 }"
            @click="filterOpen = true"
          >
            <SlidersHorizontal :size="18" />
          </button>
        </div>
        <p v-if="resultsLabel" class="mt-3 text-xs text-gray-400">
          {{ resultsLabel }}
          <button
            v-if="selectedTypes.length > 0"
            type="button"
            class="font-semibold text-brand underline underline-offset-2"
            @click="clearFilters"
          >
            Borrar filtro
          </button>
        </p>
      </div>
    </header>

    <PokemonList
      :items="items"
      :loading="loading"
      :initial-loading="initialLoading"
      :error="error"
      :has-more="hasMore"
      @load-more="loadMore"
      @retry="retry"
    />

    <FilterModal v-model="filterOpen" :selected="selectedTypes" @apply="applyFilters" />
  </div>
</template>
