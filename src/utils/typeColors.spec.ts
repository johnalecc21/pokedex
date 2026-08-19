import { describe, expect, it } from 'vitest'
import { getTypeBaseColor, getTypeLabel, getTypeLightColor } from '@/utils/typeColors'

describe('typeColors', () => {
  it('returns a distinct base color per type', () => {
    expect(getTypeBaseColor('fire')).toBe('#F08030')
    expect(getTypeBaseColor('water')).toBe('#6890F0')
  })

  it('returns a lighter tint for card backgrounds', () => {
    expect(getTypeLightColor('grass')).toBe('#A7DB8D')
  })

  it('returns the Spanish label for a type', () => {
    expect(getTypeLabel('poison')).toBe('Veneno')
    expect(getTypeLabel('psychic')).toBe('Psíquico')
  })
})
