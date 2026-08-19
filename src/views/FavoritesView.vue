<script setup lang="ts">
import { HeartCrack } from '@lucide/vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import FavoriteCard from '@/components/pokemon/FavoriteCard.vue'
import { useFavoritesStore } from '@/stores/favorites.store'

const favoritesStore = useFavoritesStore()

function remove(name: string): void {
  favoritesStore.removeFavorite(name)
}
</script>

<template>
  <div class="flex flex-1 flex-col">
    <header class="px-4 pb-3 pt-5">
      <h1 class="text-xl font-bold text-gray-900">Favoritos</h1>
    </header>

    <EmptyState
      v-if="favoritesStore.favorites.length === 0"
      title="No has marcado ningún Pokémon como favorito"
      description="Haz clic en el ícono de corazón de tus Pokémon favoritos y aparecerán aquí."
    >
      <template #icon><HeartCrack :size="72" :stroke-width="1.25" /></template>
    </EmptyState>

    <div v-else class="flex flex-1 flex-col gap-3 p-4">
      <FavoriteCard
        v-for="pokemon in favoritesStore.favorites"
        :key="pokemon.name"
        :pokemon="pokemon"
        @remove="remove"
      />
    </div>
  </div>
</template>
