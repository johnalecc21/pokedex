import { afterEach, describe, expect, it, vi } from 'vitest'
import { getPokemonByName, getPokemonIndex, toSummary } from '@/services/pokemonApi'

function jsonResponse(body: unknown, ok = true, status = 200): Response {
  return {
    ok,
    status,
    json: () => Promise.resolve(body),
  } as Response
}

describe('pokemonApi', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('getPokemonIndex maps results and derives the numeric id from the url', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      jsonResponse({
        count: 2,
        next: null,
        previous: null,
        results: [
          { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' },
          { name: 'ivysaur', url: 'https://pokeapi.co/api/v2/pokemon/2/' },
        ],
      }),
    )
    vi.stubGlobal('fetch', fetchMock)

    const index = await getPokemonIndex()

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('https://pokeapi.co/api/v2/pokemon?limit='),
      expect.anything(),
    )
    expect(index).toEqual([
      { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/', id: 1 },
      { name: 'ivysaur', url: 'https://pokeapi.co/api/v2/pokemon/2/', id: 2 },
    ])
  })

  it('getPokemonByName maps the raw detail response into the domain shape', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      jsonResponse({
        id: 1,
        name: 'bulbasaur',
        height: 7,
        weight: 69,
        base_experience: 64,
        types: [
          { slot: 1, type: { name: 'grass', url: '' } },
          { slot: 2, type: { name: 'poison', url: '' } },
        ],
        abilities: [
          { ability: { name: 'chlorophyll', url: '' }, is_hidden: true, slot: 2 },
          { ability: { name: 'overgrow', url: '' }, is_hidden: false, slot: 1 },
        ],
        stats: [{ base_stat: 45, effort: 0, stat: { name: 'hp', url: '' } }],
        sprites: {
          front_default: 'front.png',
          other: { 'official-artwork': { front_default: 'artwork.png' } },
        },
      }),
    )
    vi.stubGlobal('fetch', fetchMock)

    const detail = await getPokemonByName('bulbasaur')

    expect(detail.id).toBe(1)
    expect(detail.types).toEqual(['grass', 'poison'])
    expect(detail.weightKg).toBe(6.9)
    expect(detail.heightM).toBe(0.7)
    expect(detail.primaryAbility).toBe('overgrow')
    expect(detail.sprite).toBe('artwork.png')
    expect(detail.weaknesses).toContain('fire')
  })

  it('toSummary strips a detail down to the card-sized shape', () => {
    const summary = toSummary({
      id: 1,
      name: 'bulbasaur',
      sprite: 'artwork.png',
      types: ['grass', 'poison'],
      heightM: 0.7,
      weightKg: 6.9,
      baseExperience: 64,
      primaryAbility: 'overgrow',
      stats: [],
      weaknesses: [],
    })

    expect(summary).toEqual({ id: 1, name: 'bulbasaur', sprite: 'artwork.png', types: ['grass', 'poison'] })
  })

  it('throws an HttpError when the response is not ok', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({}, false, 404)))

    await expect(getPokemonByName('not-a-pokemon')).rejects.toThrow()
  })
})
