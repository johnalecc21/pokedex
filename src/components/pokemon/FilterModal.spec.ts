import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import FilterModal from '@/components/pokemon/FilterModal.vue'
import type { PokemonTypeName } from '@/types/pokemon'

function mountModal(selected: PokemonTypeName[] = []) {
  return mount(FilterModal, {
    props: { modelValue: true, selected },
    global: {
      stubs: { Teleport: { template: '<div><slot /></div>' } },
    },
  })
}

function checkboxFor(wrapper: ReturnType<typeof mountModal>, labelStart: string) {
  const label = wrapper.findAll('label').find((l) => l.text().startsWith(labelStart))
  if (!label) throw new Error(`label starting with "${labelStart}" not found`)
  return label.find('input')
}

describe('FilterModal', () => {
  it('emits the selected types on Aplicar', async () => {
    const wrapper = mountModal()

    await checkboxFor(wrapper, 'Fuego').setValue(true)
    const applyButton = wrapper.findAll('button').find((b) => b.text() === 'Aplicar')!
    await applyButton.trigger('click')

    expect(wrapper.emitted('apply')?.[0]?.[0]).toEqual(['fire'])
    expect(wrapper.emitted('update:modelValue')?.[0]?.[0]).toBe(false)
  })

  it('discards pending changes on Cancelar', async () => {
    const wrapper = mountModal(['water'])

    await checkboxFor(wrapper, 'Fuego').setValue(true)
    const cancelButton = wrapper.findAll('button').find((b) => b.text() === 'Cancelar')!
    await cancelButton.trigger('click')

    expect(wrapper.emitted('apply')).toBeUndefined()
    expect(wrapper.emitted('update:modelValue')?.[0]?.[0]).toBe(false)
  })

  it('starts pre-checked with the currently applied types', () => {
    const wrapper = mountModal(['water'])
    const waterCheckbox = checkboxFor(wrapper, 'Agua')

    expect((waterCheckbox.element as HTMLInputElement).checked).toBe(true)
  })
})
