<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Construction } from '@lucide/vue'
import EmptyState from '@/components/ui/EmptyState.vue'

const route = useRoute()
const title = computed(() => (route.meta.title as string) ?? 'Próximamente')
</script>

<template>
  <div class="flex flex-1 flex-col">
    <header class="px-4 pb-3 pt-5">
      <h1 class="text-xl font-bold text-gray-900">{{ title }}</h1>
    </header>
    <EmptyState
      title="¡Muy pronto disponible!"
      description="Estamos trabajando para traerte esta sección. Vuelve más adelante para descubrir todas las novedades."
    >
      <template #icon><Construction :size="72" :stroke-width="1.25" /></template>
    </EmptyState>
  </div>
</template>
