<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { BookOpen, RefreshCcw } from '@lucide/vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useOnboarding } from '@/composables/useOnboarding'

interface Slide {
  icon: typeof BookOpen
  title: string
  subtitle: string
  cta: string
}

// Illustrations are a stand-in: the Figma file's original character art
// wasn't available (no edit access to export assets), so each slide uses a
// simple icon-in-a-blob treatment instead — see README.
const slides: Slide[] = [
  {
    icon: BookOpen,
    title: 'Todos los Pokémon en un solo lugar',
    subtitle:
      'Accede a una amplia lista de Pokémon de todas las generaciones creadas por Nintendo.',
    cta: 'Continuar',
  },
  {
    icon: RefreshCcw,
    title: 'Mantén tu Pokédex actualizada',
    subtitle:
      'Guarda tus Pokémon favoritos, ajusta tus preferencias y encuentra novedades en la aplicación.',
    cta: 'Empecemos',
  },
]

const router = useRouter()
const { completeOnboarding } = useOnboarding()
const step = ref(0)
const current = computed(() => slides[step.value]!)

function next(): void {
  if (step.value < slides.length - 1) {
    step.value += 1
    return
  }
  completeOnboarding()
  router.replace('/pokedex')
}
</script>

<template>
  <div class="flex flex-1 flex-col justify-between bg-white px-8 pb-10 pt-16">
    <div class="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center text-center">
      <div class="mb-10 flex h-40 w-40 items-center justify-center rounded-full bg-brand/10">
        <component :is="current.icon" :size="64" class="text-brand" :stroke-width="1.5" />
      </div>
      <h1 class="text-xl font-bold text-gray-900">{{ current.title }}</h1>
      <p class="mt-3 text-sm leading-relaxed text-gray-400">{{ current.subtitle }}</p>
    </div>

    <div class="mx-auto flex w-full max-w-md flex-col items-center gap-6">
      <div class="flex items-center gap-2">
        <span
          v-for="(slide, index) in slides"
          :key="slide.title"
          class="h-1.5 rounded-full transition-all"
          :class="index === step ? 'w-6 bg-brand' : 'w-1.5 bg-gray-200'"
        />
      </div>
      <BaseButton @click="next">{{ current.cta }}</BaseButton>
    </div>
  </div>
</template>
