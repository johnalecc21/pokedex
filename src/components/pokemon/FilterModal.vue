<script setup lang="ts">
import { ref, watch } from 'vue'
import { ChevronDown, ChevronUp } from '@lucide/vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { POKEMON_TYPES, type PokemonTypeName } from '@/types/pokemon'
import { getTypeLabel } from '@/utils/typeColors'

const props = defineProps<{ modelValue: boolean; selected: PokemonTypeName[] }>()
const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  apply: [types: PokemonTypeName[]]
}>()

const pending = ref<PokemonTypeName[]>([...props.selected])
const expanded = ref(true)

watch(
  () => props.modelValue,
  (open) => {
    if (open) pending.value = [...props.selected]
  },
)

function toggleType(type: PokemonTypeName): void {
  pending.value = pending.value.includes(type)
    ? pending.value.filter((t) => t !== type)
    : [...pending.value, type]
}

function apply(): void {
  emit('apply', pending.value)
  emit('update:modelValue', false)
}

function cancel(): void {
  emit('update:modelValue', false)
}
</script>

<template>
  <BaseModal
    :model-value="modelValue"
    title="Filtra por tus preferencias"
    @update:model-value="cancel"
  >
    <button
      type="button"
      class="flex w-full items-center justify-between border-b border-gray-100 py-3 text-sm font-semibold text-gray-900"
      @click="expanded = !expanded"
    >
      Tipo
      <component :is="expanded ? ChevronUp : ChevronDown" :size="18" class="text-gray-400" />
    </button>

    <ul v-if="expanded" class="max-h-64 divide-y divide-gray-50 overflow-y-auto">
      <li v-for="type in POKEMON_TYPES" :key="type">
        <label class="flex cursor-pointer items-center justify-between py-3 text-sm text-gray-700">
          {{ getTypeLabel(type) }}
          <input
            type="checkbox"
            class="h-4 w-4 rounded border-gray-300 text-brand focus:ring-brand"
            :checked="pending.includes(type)"
            @change="toggleType(type)"
          />
        </label>
      </li>
    </ul>

    <div class="mt-5 flex flex-col gap-2.5">
      <BaseButton @click="apply">Aplicar</BaseButton>
      <BaseButton variant="secondary" @click="cancel">Cancelar</BaseButton>
    </div>
  </BaseModal>
</template>
