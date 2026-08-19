import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { usePokemonBrowser } from '@/composables/usePokemonBrowser'
import type { PokemonDetail, PokemonTypeName } from '@/types/pokemon'

const DETAILS = vi.hoisted(() => {
  function makeDetail(id: number, name: string, types: PokemonTypeName[]): PokemonDetail {
    return {
      id,
      name,
      sprite: `${name}.png`,
      types,
      heightM: 1,
      weightKg: 1,
      baseExperience: 1,
      primaryAbility: 'ability',
      stats: [],
      weaknesses: [],
    }
  }

  const details: Record<string, PokemonDetail> = {
    bulbasaur: makeDetail(1, 'bulbasaur', ['grass', 'poison']),
    charmander: makeDetail(4, 'charmander', ['fire']),
    squirtle: makeDetail(7, 'squirtle', ['water']),
    pikachu: makeDetail(25, 'pikachu', ['electric']),
    eevee: makeDetail(133, 'eevee', ['normal']),
  }
  return details
})

vi.mock('@/services/pokemonApi', () => ({
  getPokemonIndex: vi.fn().mockResolvedValue(
    Object.values(DETAILS).map((d) => ({
      name: d.name,
      url: `https://pokeapi.co/api/v2/pokemon/${d.id}/`,
      id: d.id,
    })),
  ),
  getPokemonByName: vi.fn((name: string) => {
    const detail = DETAILS[name]
    return detail ? Promise.resolve(detail) : Promise.reject(new Error('not found'))
  }),
}))

describe('usePokemonBrowser', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('loads the index and fetches details for the first page on init', async () => {
    const browser = usePokemonBrowser()
    await browser.init()

    expect(browser.items.value.map((p) => p.name).sort()).toEqual(
      Object.keys(DETAILS).sort(),
    )
    expect(browser.hasMore.value).toBe(false)
    expect(browser.initialLoading.value).toBe(false)
    expect(browser.error.value).toBeNull()
  })

  it('filters by search query, resetting pagination', async () => {
    const browser = usePokemonBrowser()
    await browser.init()

    browser.searchQuery.value = 'char'

    await vi.waitFor(() => {
      expect(browser.items.value.map((p) => p.name)).toEqual(['charmander'])
    })
  })

  it('filters by selected type', async () => {
    const browser = usePokemonBrowser()
    await browser.init()

    browser.selectedTypes.value = ['water']

    await vi.waitFor(() => {
      expect(browser.items.value.map((p) => p.name)).toEqual(['squirtle'])
    })
  })

  it('combines search and type filter', async () => {
    const browser = usePokemonBrowser()
    await browser.init()

    browser.searchQuery.value = 'e'
    browser.selectedTypes.value = ['normal']

    await vi.waitFor(() => {
      expect(browser.items.value.map((p) => p.name)).toEqual(['eevee'])
    })
  })
})
