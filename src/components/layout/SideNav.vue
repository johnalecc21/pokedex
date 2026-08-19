<script setup lang="ts">
import PokeballIcon from '@/components/ui/PokeballIcon.vue'
import { NAV_TABS } from '@/components/layout/navTabs'
</script>

<template>
  <nav class="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-gray-100 bg-white px-4 py-6 md:flex">
    <RouterLink to="/pokedex" class="mb-8 flex items-center gap-2 px-2">
      <PokeballIcon :size="28" />
      <span class="text-lg font-bold text-gray-900">Pokédex</span>
    </RouterLink>

    <RouterLink
      v-for="tab in NAV_TABS"
      :key="tab.to"
      :to="tab.to"
      class="mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-50"
      active-class="!bg-brand/10 !text-brand"
    >
      <component :is="tab.icon" :size="20" :stroke-width="2" />
      {{ tab.label }}
    </RouterLink>
  </nav>
</template>
