<script setup lang="ts">
import BottomNav from '@/components/layout/BottomNav.vue'
</script>

<template>
  <div class="flex min-h-full flex-1 flex-col">
    <div class="flex flex-1 flex-col overflow-y-auto scrollbar-none">
      <RouterView />
    </div>
    <BottomNav />
  </div>
</template>
