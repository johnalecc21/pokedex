<script setup lang="ts">
import { NAV_TABS } from '@/components/layout/navTabs'
</script>

<template>
  <nav
    class="sticky bottom-0 z-30 flex border-t border-gray-100 bg-white/95 px-2 pt-2 backdrop-blur md:hidden"
    style="padding-bottom: max(env(safe-area-inset-bottom), 8px)"
  >
    <RouterLink
      v-for="tab in NAV_TABS"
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
