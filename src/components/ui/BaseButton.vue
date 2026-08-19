<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary' | 'ghost'
    type?: 'button' | 'submit'
    disabled?: boolean
  }>(),
  {
    variant: 'primary',
    type: 'button',
    disabled: false,
  },
)
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    class="flex h-12 w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold transition active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
    :class="{
      'bg-brand text-white hover:bg-brand-dark': variant === 'primary',
      'bg-gray-100 text-gray-700 hover:bg-gray-200': variant === 'secondary',
      'bg-transparent text-gray-500 hover:bg-gray-50': variant === 'ghost',
    }"
  >
    <slot />
  </button>
</template>
