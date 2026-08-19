<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import PokeballIcon from '@/components/ui/PokeballIcon.vue'
import { useOnboarding } from '@/composables/useOnboarding'
import { usePokemonStore } from '@/stores/pokemon.store'

const router = useRouter()
const { hasCompletedOnboarding } = useOnboarding()
const pokemonStore = usePokemonStore()

const MIN_SPLASH_MS = 1200

onMounted(async () => {
  await Promise.all([pokemonStore.loadIndex(), new Promise((r) => setTimeout(r, MIN_SPLASH_MS))])
  router.replace(hasCompletedOnboarding() ? '/pokedex' : '/onboarding')
})
</script>

<template>
  <div class="flex flex-1 flex-col items-center justify-center bg-white">
    <div class="animate-pokeball-bounce">
      <PokeballIcon :size="112" />
    </div>
  </div>
</template>
