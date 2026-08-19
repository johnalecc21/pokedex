import { describe, expect, it } from 'vitest'
import {
  capitalize,
  extractIdFromUrl,
  formatHeightM,
  formatPokemonName,
  formatPokemonNumber,
  formatWeightKg,
} from '@/utils/formatters'

describe('capitalize', () => {
  it('uppercases only the first letter', () => {
    expect(capitalize('bulbasaur')).toBe('Bulbasaur')
  })

  it('returns falsy input unchanged', () => {
    expect(capitalize('')).toBe('')
  })
})

describe('formatPokemonName', () => {
  it('capitalizes simple names', () => {
    expect(formatPokemonName('charmander')).toBe('Charmander')
  })

  it('splits hyphenated names into separate capitalized words', () => {
    expect(formatPokemonName('mr-mime')).toBe('Mr Mime')
  })
})

describe('formatPokemonNumber', () => {
  it('pads the id to three digits with a N° prefix', () => {
    expect(formatPokemonNumber(1)).toBe('N°001')
    expect(formatPokemonNumber(25)).toBe('N°025')
    expect(formatPokemonNumber(150)).toBe('N°150')
  })

  it('does not truncate ids longer than three digits', () => {
    expect(formatPokemonNumber(10034)).toBe('N°10034')
  })
})

describe('formatWeightKg', () => {
  it('converts hectograms to kilograms', () => {
    expect(formatWeightKg(69)).toBe(6.9)
  })
})

describe('formatHeightM', () => {
  it('converts decimetres to metres', () => {
    expect(formatHeightM(7)).toBe(0.7)
  })
})

describe('extractIdFromUrl', () => {
  it('reads the numeric id from a PokeAPI resource url', () => {
    expect(extractIdFromUrl('https://pokeapi.co/api/v2/pokemon/1/')).toBe(1)
  })

  it('returns 0 when no id is present', () => {
    expect(extractIdFromUrl('https://pokeapi.co/api/v2/pokemon/')).toBe(0)
  })
})
