import type { PokemonTypeName } from '@/types/pokemon'

interface TypeColor {
  /** Saturated brand color for this type — used on badges and detail hero */
  base: string
  /** Soft/pastel tint — used as card background */
  light: string
}

// Widely-used community color chart for Pokémon types (Bulbapedia-derived).
export const TYPE_COLORS: Record<PokemonTypeName, TypeColor> = {
  normal: { base: '#A8A878', light: '#C6C6A7' },
  fire: { base: '#F08030', light: '#F5AC78' },
  water: { base: '#6890F0', light: '#9DB7F5' },
  electric: { base: '#F8D030', light: '#FAE078' },
  grass: { base: '#78C850', light: '#A7DB8D' },
  ice: { base: '#98D8D8', light: '#BCE6E6' },
  fighting: { base: '#C03028', light: '#D67873' },
  poison: { base: '#A040A0', light: '#C183C1' },
  ground: { base: '#E0C068', light: '#EBD69D' },
  flying: { base: '#A890F0', light: '#C6B7F5' },
  psychic: { base: '#F85888', light: '#FA92B2' },
  bug: { base: '#A8B820', light: '#C6D16E' },
  rock: { base: '#B8A038', light: '#D1C17D' },
  ghost: { base: '#705898', light: '#A292BC' },
  dragon: { base: '#7038F8', light: '#A27DFA' },
  dark: { base: '#705848', light: '#A29288' },
  steel: { base: '#B8B8D0', light: '#D1D1E0' },
  fairy: { base: '#EE99AC', light: '#F4BDC9' },
}

export const TYPE_LABELS_ES: Record<PokemonTypeName, string> = {
  normal: 'Normal',
  fire: 'Fuego',
  water: 'Agua',
  electric: 'Eléctrico',
  grass: 'Planta',
  ice: 'Hielo',
  fighting: 'Lucha',
  poison: 'Veneno',
  ground: 'Tierra',
  flying: 'Volador',
  psychic: 'Psíquico',
  bug: 'Bicho',
  rock: 'Roca',
  ghost: 'Fantasma',
  dragon: 'Dragón',
  dark: 'Siniestro',
  steel: 'Acero',
  fairy: 'Hada',
}

export function getTypeBaseColor(type: PokemonTypeName): string {
  return TYPE_COLORS[type]?.base ?? TYPE_COLORS.normal.base
}

export function getTypeLightColor(type: PokemonTypeName): string {
  return TYPE_COLORS[type]?.light ?? TYPE_COLORS.normal.light
}

export function getTypeLabel(type: PokemonTypeName): string {
  return TYPE_LABELS_ES[type] ?? type
}
