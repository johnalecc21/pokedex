<script setup lang="ts">
import { Heart, House, Globe, User } from '@lucide/vue'

const tabs = [
  { to: '/pokedex', label: 'Pokedex', icon: House },
  { to: '/regiones', label: 'Regiones', icon: Globe },
  { to: '/favoritos', label: 'Favoritos', icon: Heart },
  { to: '/perfil', label: 'Perfil', icon: User },
]
</script>

<template>
  <nav
    class="sticky bottom-0 z-30 flex border-t border-gray-100 bg-white/95 px-2 pt-2 backdrop-blur"
    style="padding-bottom: max(env(safe-area-inset-bottom), 8px)"
  >
    <RouterLink
      v-for="tab in tabs"
      :key="tab.to"
      :to="tab.to"
      class="flex flex-1 flex-col items-center gap-1 rounded-xl py-1.5 text-[11px] font-medium text-gray-400 transition-colors"
      active-class="!text-brand"
    >
      <component :is="tab.icon" :size="22" :stroke-width="2" />
      {{ tab.label }}
    </RouterLink>
  </nav>
</template>
