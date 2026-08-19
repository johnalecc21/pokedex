<script setup lang="ts">
import { X } from '@lucide/vue'

defineProps<{ modelValue: boolean; title?: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()

function close(): void {
  emit('update:modelValue', false)
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex items-end justify-center bg-black/40 md:items-center md:p-4"
        @click.self="close"
      >
        <Transition name="slide-up" appear>
          <div
            class="max-h-[85vh] w-full max-w-app overflow-y-auto rounded-t-3xl bg-white p-5 pb-8 md:max-w-md md:rounded-3xl md:pb-5"
          >
            <div class="mb-4 flex items-center justify-between">
              <h2 v-if="title" class="text-lg font-semibold text-gray-900">{{ title }}</h2>
              <button
                type="button"
                aria-label="Cerrar"
                class="ml-auto rounded-full p-1.5 text-gray-400 hover:bg-gray-100"
                @click="close"
              >
                <X :size="20" />
              </button>
            </div>
            <slot />
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.25s ease;
}
.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}
</style>
