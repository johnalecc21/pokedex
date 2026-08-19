import type { PokemonTypeName } from '@/types/pokemon'

/**
 * Static type-effectiveness chart: for each type, the types it is weak
 * against (takes super-effective damage from). This is fixed game data —
 * modeling it as a constant avoids a third network call (PokeAPI only
 * exposes it via /type/{name}, and the brief asks for two endpoints).
 *
 * Dual-type weaknesses are the union of each type's weaknesses, which is a
 * deliberate simplification: it doesn't compound 4x cases, it only flags
 * "takes extra damage from".
 */
const TYPE_WEAKNESSES: Record<PokemonTypeName, PokemonTypeName[]> = {
  normal: ['fighting'],
  fire: ['water', 'ground', 'rock'],
  water: ['electric', 'grass'],
  electric: ['ground'],
  grass: ['fire', 'ice', 'poison', 'flying', 'bug'],
  ice: ['fire', 'fighting', 'rock', 'steel'],
  fighting: ['flying', 'psychic', 'fairy'],
  poison: ['ground', 'psychic'],
  ground: ['water', 'grass', 'ice'],
  flying: ['electric', 'ice', 'rock'],
  psychic: ['bug', 'ghost', 'dark'],
  bug: ['fire', 'flying', 'rock'],
  rock: ['water', 'grass', 'fighting', 'ground', 'steel'],
  ghost: ['ghost', 'dark'],
  dragon: ['ice', 'dragon', 'fairy'],
  dark: ['fighting', 'bug', 'fairy'],
  steel: ['fire', 'fighting', 'ground'],
  fairy: ['poison', 'steel'],
}

export function getWeaknesses(types: PokemonTypeName[]): PokemonTypeName[] {
  const weaknesses = new Set<PokemonTypeName>()
  for (const type of types) {
    for (const weakness of TYPE_WEAKNESSES[type] ?? []) {
      if (!types.includes(weakness)) weaknesses.add(weakness)
    }
  }
  return [...weaknesses]
}
