import { getJson } from '@/services/http'
import { extractIdFromUrl, formatHeightM, formatWeightKg } from '@/utils/formatters'
import { getWeaknesses } from '@/utils/typeEffectiveness'
import type {
  PokemonDetail,
  PokemonDetailResponse,
  PokemonListItem,
  PokemonListResponse,
  PokemonSummary,
} from '@/types/pokemon'

const BASE_URL = 'https://pokeapi.co/api/v2'

export interface PokemonIndexEntry extends PokemonListItem {
  id: number
}

/**
 * The full name/url index (~1300 entries, no sprites/types) — a single
 * lightweight call used to power search and pagination without ever
 * fetching every Pokémon's detail up front. See README for the rationale.
 */
export async function getPokemonIndex(): Promise<PokemonIndexEntry[]> {
  const response = await getJson<PokemonListResponse>(`${BASE_URL}/pokemon?limit=100000&offset=0`)
  return response.results.map((item) => ({ ...item, id: extractIdFromUrl(item.url) }))
}

export async function getPokemonByName(name: string): Promise<PokemonDetail> {
  const raw = await getJson<PokemonDetailResponse>(`${BASE_URL}/pokemon/${name}`)
  return mapToDetail(raw)
}

function getSpriteUrl(raw: PokemonDetailResponse): string {
  return (
    raw.sprites.other?.['official-artwork']?.front_default ??
    raw.sprites.other?.home?.front_default ??
    raw.sprites.front_default ??
    ''
  )
}

function mapToDetail(raw: PokemonDetailResponse): PokemonDetail {
  const types = raw.types.sort((a, b) => a.slot - b.slot).map((t) => t.type.name)
  const primaryAbility =
    raw.abilities.find((a) => !a.is_hidden)?.ability.name ?? raw.abilities[0]?.ability.name ?? ''

  return {
    id: raw.id,
    name: raw.name,
    sprite: getSpriteUrl(raw),
    types,
    heightM: formatHeightM(raw.height),
    weightKg: formatWeightKg(raw.weight),
    baseExperience: raw.base_experience ?? 0,
    primaryAbility,
    stats: raw.stats.map((s) => ({ name: s.stat.name, base: s.base_stat })),
    weaknesses: getWeaknesses(types),
  }
}

export function toSummary(detail: PokemonDetail): PokemonSummary {
  return { id: detail.id, name: detail.name, sprite: detail.sprite, types: detail.types }
}
