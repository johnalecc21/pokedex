<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, Ghost, Heart, Share2 } from '@lucide/vue'
import PokeballSpinner from '@/components/ui/PokeballSpinner.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import TypeBadge from '@/components/ui/TypeBadge.vue'
import { usePokemonStore } from '@/stores/pokemon.store'
import { useFavoritesStore } from '@/stores/favorites.store'
import { toSummary } from '@/services/pokemonApi'
import { useClipboard } from '@/composables/useClipboard'
import { formatPokemonName, formatPokemonNumber } from '@/utils/formatters'
import { getTypeBaseColor, getTypeLabel, getTypeLightColor } from '@/utils/typeColors'

const STAT_LABELS: Record<string, string> = {
  hp: 'PS',
  attack: 'Ataque',
  defense: 'Defensa',
  speed: 'Velocidad',
}
const MAX_STAT_SCALE = 150

const route = useRoute()
const router = useRouter()
const pokemonStore = usePokemonStore()
const favoritesStore = useFavoritesStore()
const { copied, copy } = useClipboard()

const name = computed(() => String(route.params.name))
const loading = ref(true)

const pokemon = computed(() => pokemonStore.getCachedDetail(name.value))
const loadError = computed(() => pokemonStore.detailErrors.get(name.value) ?? null)

async function load(): Promise<void> {
  loading.value = true
  await pokemonStore.fetchDetail(name.value)
  loading.value = false
}

onMounted(load)
watch(name, load)

const isFavorite = computed(() =>
  pokemon.value ? favoritesStore.isFavorite(pokemon.value.name) : false,
)

function toggleFavorite(): void {
  if (pokemon.value) favoritesStore.toggleFavorite(toSummary(pokemon.value))
}

async function share(): Promise<void> {
  if (!pokemon.value) return
  const p = pokemon.value
  const parts = [
    formatPokemonName(p.name),
    ...p.types.map((type) => getTypeLabel(type)),
    `${p.weightKg} kg`,
    `${p.heightM} m`,
    formatPokemonName(p.primaryAbility),
  ]
  await copy(parts.join(', '))
}

const heroColor = computed(() => (pokemon.value ? getTypeLightColor(pokemon.value.types[0]!) : '#f4f4f6'))

const displayedStats = computed(() => (pokemon.value?.stats ?? []).filter((s) => s.name in STAT_LABELS))
</script>

<template>
  <div class="flex flex-1 flex-col">
    <div v-if="loading" class="flex flex-1 items-center justify-center">
      <PokeballSpinner label="Cargando pokémon..." />
    </div>

    <EmptyState
      v-else-if="loadError || !pokemon"
      title="Algo salió mal..."
      description="No pudimos cargar este pokémon. Verifica tu conexión e intenta nuevamente."
    >
      <template #icon><Ghost :size="72" :stroke-width="1.25" /></template>
      <template #action><BaseButton @click="load">Reintentar</BaseButton></template>
    </EmptyState>

    <template v-else>
      <div class="md:mx-auto md:flex md:w-full md:max-w-6xl md:items-start md:gap-10 md:px-8 md:py-8">
        <div
          class="relative px-4 pb-6 pt-5 md:sticky md:top-6 md:w-2/5 md:shrink-0 md:rounded-3xl md:px-8 md:py-8"
          :style="{ backgroundColor: heroColor }"
        >
        <div class="flex items-center justify-between">
          <button
            type="button"
            aria-label="Volver"
            class="rounded-full bg-white/40 p-2 text-gray-800"
            @click="router.back()"
          >
            <ArrowLeft :size="20" />
          </button>
          <div class="flex items-center gap-2">
            <button
              type="button"
              aria-label="Compartir"
              class="relative rounded-full bg-white/40 p-2 text-gray-800"
              @click="share"
            >
              <Share2 :size="20" />
              <span
                v-if="copied"
                class="absolute -bottom-8 right-0 whitespace-nowrap rounded-md bg-gray-900 px-2 py-1 text-[11px] text-white"
              >
                Copiado
              </span>
            </button>
            <button
              type="button"
              :aria-label="isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'"
              class="rounded-full bg-white/40 p-2 text-gray-800"
              @click="toggleFavorite"
            >
              <Heart :size="20" :fill="isFavorite ? '#EE1515' : 'none'" :color="isFavorite ? '#EE1515' : 'currentColor'" />
            </button>
          </div>
        </div>

        <div class="mt-2 flex flex-col items-center text-center">
          <img
            v-if="pokemon.sprite"
            :src="pokemon.sprite"
            :alt="pokemon.name"
            class="h-44 w-44 object-contain drop-shadow-xl"
          />
          <h1 class="mt-2 text-2xl font-bold text-gray-900">{{ formatPokemonName(pokemon.name) }}</h1>
          <p class="text-sm font-medium text-gray-500">{{ formatPokemonNumber(pokemon.id) }}</p>
          <div class="mt-3 flex gap-2">
            <TypeBadge v-for="type in pokemon.types" :key="type" :type="type" />
          </div>
        </div>
      </div>

      <div class="flex-1 space-y-6 px-5 py-6 md:px-0 md:py-0">
        <div class="grid grid-cols-2 gap-4">
          <div class="rounded-2xl bg-gray-50 p-4 text-center">
            <p class="text-[11px] font-medium uppercase tracking-wide text-gray-400">Peso</p>
            <p class="mt-1 text-sm font-semibold text-gray-900">{{ pokemon.weightKg }} kg</p>
          </div>
          <div class="rounded-2xl bg-gray-50 p-4 text-center">
            <p class="text-[11px] font-medium uppercase tracking-wide text-gray-400">Altura</p>
            <p class="mt-1 text-sm font-semibold text-gray-900">{{ pokemon.heightM }} m</p>
          </div>
          <div class="rounded-2xl bg-gray-50 p-4 text-center">
            <p class="text-[11px] font-medium uppercase tracking-wide text-gray-400">Exp. base</p>
            <p class="mt-1 text-sm font-semibold text-gray-900">{{ pokemon.baseExperience }}</p>
          </div>
          <div class="rounded-2xl bg-gray-50 p-4 text-center">
            <p class="text-[11px] font-medium uppercase tracking-wide text-gray-400">Habilidad</p>
            <p class="mt-1 truncate text-sm font-semibold text-gray-900">
              {{ formatPokemonName(pokemon.primaryAbility) }}
            </p>
          </div>
        </div>

        <div v-if="displayedStats.length > 0">
          <h2 class="mb-3 text-sm font-semibold text-gray-900">Estadísticas base</h2>
          <div class="space-y-2.5">
            <div v-for="stat in displayedStats" :key="stat.name" class="flex items-center gap-3">
              <span class="w-20 shrink-0 text-xs font-medium text-gray-400">{{ STAT_LABELS[stat.name] }}</span>
              <div class="h-2 flex-1 overflow-hidden rounded-full bg-gray-100">
                <div
                  class="h-full rounded-full"
                  :style="{
                    width: `${Math.min(100, (stat.base / MAX_STAT_SCALE) * 100)}%`,
                    backgroundColor: getTypeBaseColor(pokemon.types[0]!),
                  }"
                />
              </div>
              <span class="w-8 shrink-0 text-right text-xs font-semibold text-gray-700">{{ stat.base }}</span>
            </div>
          </div>
        </div>

        <div v-if="pokemon.weaknesses.length > 0">
          <h2 class="mb-3 text-sm font-semibold text-gray-900">Debilidades</h2>
          <div class="flex flex-wrap gap-2">
            <TypeBadge v-for="type in pokemon.weaknesses" :key="type" :type="type" size="sm" />
          </div>
        </div>
      </div>
      </div>
    </template>
  </div>
</template>
