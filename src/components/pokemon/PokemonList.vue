<script setup lang="ts">
import type { ComponentPublicInstance } from 'vue'
import { Ghost, SearchX } from '@lucide/vue'
import PokemonCard from '@/components/pokemon/PokemonCard.vue'
import PokeballSpinner from '@/components/ui/PokeballSpinner.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useInfiniteScroll } from '@/composables/useInfiniteScroll'
import type { PokemonDetail } from '@/types/pokemon'

const props = defineProps<{
  items: PokemonDetail[]
  loading: boolean
  initialLoading: boolean
  error: string | null
  hasMore: boolean
}>()

const emit = defineEmits<{ loadMore: []; retry: [] }>()

const { sentinel } = useInfiniteScroll(() => {
  if (!props.loading && props.hasMore) emit('loadMore')
})

function setSentinelRef(el: Element | ComponentPublicInstance | null): void {
  sentinel.value = el instanceof Element ? el : null
}
</script>

<template>
  <div v-if="initialLoading" class="flex flex-1 items-center justify-center py-16">
    <PokeballSpinner label="Cargando pokémon..." />
  </div>

  <EmptyState
    v-else-if="error && items.length === 0"
    title="Algo salió mal..."
    description="No pudimos cargar la información en este momento. Verifica tu conexión o intenta nuevamente más tarde."
  >
    <template #icon>
      <Ghost :size="72" :stroke-width="1.25" />
    </template>
    <template #action>
      <BaseButton @click="emit('retry')">Reintentar</BaseButton>
    </template>
  </EmptyState>

  <EmptyState
    v-else-if="!loading && items.length === 0"
    title="No se encontraron pokémon"
    description="Prueba con otro nombre o ajusta los filtros aplicados."
  >
    <template #icon>
      <SearchX :size="72" :stroke-width="1.25" />
    </template>
  </EmptyState>

  <div v-else class="flex-1 p-4 md:p-6">
    <div class="mx-auto grid max-w-7xl grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3 xl:grid-cols-4">
      <PokemonCard v-for="item in items" :key="item.id" :pokemon="item" />
      <div :ref="setSentinelRef" class="col-span-full h-1 w-full" aria-hidden="true" />
    </div>
    <div v-if="loading" class="flex justify-center py-4">
      <PokeballSpinner :size="32" />
    </div>
  </div>
</template>
