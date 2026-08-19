import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { useFavoritesStore } from '@/stores/favorites.store'
import type { PokemonSummary } from '@/types/pokemon'

const bulbasaur: PokemonSummary = {
  id: 1,
  name: 'bulbasaur',
  sprite: 'bulbasaur.png',
  types: ['grass', 'poison'],
}

describe('favorites store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('starts empty', () => {
    const store = useFavoritesStore()
    expect(store.favorites).toHaveLength(0)
    expect(store.isFavorite('bulbasaur')).toBe(false)
  })

  it('adds a pokémon to favorites', () => {
    const store = useFavoritesStore()
    store.addFavorite(bulbasaur)
    expect(store.isFavorite('bulbasaur')).toBe(true)
    expect(store.favorites).toEqual([bulbasaur])
  })

  it('does not duplicate an already-favorited pokémon', () => {
    const store = useFavoritesStore()
    store.addFavorite(bulbasaur)
    store.addFavorite(bulbasaur)
    expect(store.favorites).toHaveLength(1)
  })

  it('removes a pokémon by name', () => {
    const store = useFavoritesStore()
    store.addFavorite(bulbasaur)
    store.removeFavorite('bulbasaur')
    expect(store.isFavorite('bulbasaur')).toBe(false)
    expect(store.favorites).toHaveLength(0)
  })

  it('toggleFavorite adds when absent and removes when present', () => {
    const store = useFavoritesStore()
    store.toggleFavorite(bulbasaur)
    expect(store.isFavorite('bulbasaur')).toBe(true)
    store.toggleFavorite(bulbasaur)
    expect(store.isFavorite('bulbasaur')).toBe(false)
  })
})
