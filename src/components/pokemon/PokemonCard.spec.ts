import { createPinia, setActivePinia } from 'pinia'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import PokemonCard from '@/components/pokemon/PokemonCard.vue'
import { useFavoritesStore } from '@/stores/favorites.store'
import type { PokemonDetail } from '@/types/pokemon'

const bulbasaur: PokemonDetail = {
  id: 1,
  name: 'bulbasaur',
  sprite: 'bulbasaur.png',
  types: ['grass', 'poison'],
  heightM: 0.7,
  weightKg: 6.9,
  baseExperience: 64,
  primaryAbility: 'overgrow',
  stats: [],
  weaknesses: [],
}

function mountCard() {
  setActivePinia(createPinia())
  return mount(PokemonCard, {
    props: { pokemon: bulbasaur },
    global: {
      stubs: { RouterLink: { template: '<a><slot /></a>', props: ['to'] } },
    },
  })
}

describe('PokemonCard', () => {
  it('renders the pokémon number, name and type badges', () => {
    const wrapper = mountCard()
    expect(wrapper.text()).toContain('N°001')
    expect(wrapper.text()).toContain('Bulbasaur')
    expect(wrapper.text()).toContain('Planta')
    expect(wrapper.text()).toContain('Veneno')
  })

  it('toggles the favorite store when the heart button is clicked', async () => {
    const wrapper = mountCard()
    const favoritesStore = useFavoritesStore()

    await wrapper.find('button').trigger('click')
    expect(favoritesStore.isFavorite('bulbasaur')).toBe(true)

    await wrapper.find('button').trigger('click')
    expect(favoritesStore.isFavorite('bulbasaur')).toBe(false)
  })
})
