<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 64 })
</script>

<template>
  <svg viewBox="0 0 64 64" :width="size" :height="size" class="drop-shadow-md">
    <path
      d="M32 4a28 28 0 0 1 27.86 25H40.5a9 9 0 0 0-17 0H4.14A28 28 0 0 1 32 4Z"
      fill="#EE1515"
    />
    <path
      d="M32 60A28 28 0 0 1 4.14 35H23.5a9 9 0 0 0 17 0h19.36A28 28 0 0 1 32 60Z"
      fill="#fff"
    />
    <circle cx="32" cy="32" r="8" fill="#fff" stroke="#1a1a1a" stroke-width="3" />
    <path d="M4 32h56" stroke="#1a1a1a" stroke-width="3" />
  </svg>
</template>
