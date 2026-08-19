// Raw shapes returned by pokeapi.co — kept close to the API response so the
// mapping layer (services/pokemonApi.ts) is the single place that knows about it.

export interface PokemonListItem {
  name: string
  url: string
}

export interface PokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: PokemonListItem[]
}

export interface PokemonTypeSlot {
  slot: number
  type: { name: PokemonTypeName; url: string }
}

export interface PokemonAbilitySlot {
  ability: { name: string; url: string }
  is_hidden: boolean
  slot: number
}

export interface PokemonStatSlot {
  base_stat: number
  effort: number
  stat: { name: string; url: string }
}

export interface PokemonSprites {
  front_default: string | null
  other?: {
    'official-artwork'?: { front_default: string | null }
    home?: { front_default: string | null }
  }
}

export interface PokemonDetailResponse {
  id: number
  name: string
  height: number // decimetres
  weight: number // hectograms
  base_experience: number | null
  types: PokemonTypeSlot[]
  abilities: PokemonAbilitySlot[]
  stats: PokemonStatSlot[]
  sprites: PokemonSprites
}

export const POKEMON_TYPES = [
  'normal',
  'fire',
  'water',
  'electric',
  'grass',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
  'dark',
  'steel',
  'fairy',
] as const

export type PokemonTypeName = (typeof POKEMON_TYPES)[number]

// --- Domain model used across the app (decoupled from the raw API shape) ---

export interface PokemonSummary {
  id: number
  name: string
  sprite: string
  types: PokemonTypeName[]
}

export interface PokemonStat {
  name: string
  base: number
}

export interface PokemonDetail extends PokemonSummary {
  heightM: number
  weightKg: number
  baseExperience: number
  primaryAbility: string
  stats: PokemonStat[]
  weaknesses: PokemonTypeName[]
}
