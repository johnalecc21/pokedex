import { describe, expect, it } from 'vitest'
import { getWeaknesses } from '@/utils/typeEffectiveness'

describe('getWeaknesses', () => {
  it('returns the single type weaknesses for a mono-type pokémon', () => {
    expect(getWeaknesses(['fire']).sort()).toEqual(['ground', 'rock', 'water'].sort())
  })

  it('unions weaknesses across dual types without duplicates', () => {
    // Bulbasaur: grass/poison -> fire, ice, flying, bug (grass) + ground, psychic (poison)
    expect(getWeaknesses(['grass', 'poison']).sort()).toEqual(
      ['fire', 'ice', 'flying', 'bug', 'ground', 'psychic'].sort(),
    )
  })

  it('excludes a weakness that is also one of the pokémon own types', () => {
    // Ghost is weak to ghost and dark; a ghost/dark pokémon should only show dark.
    expect(getWeaknesses(['ghost', 'dark'])).toEqual(['fighting', 'bug', 'fairy'])
  })
})
