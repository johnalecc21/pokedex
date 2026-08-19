export function capitalize(value: string): string {
  if (!value) return value
  return value.charAt(0).toUpperCase() + value.slice(1)
}

/** "bulbasaur" -> "Bulbasaur", "mr-mime" -> "Mr Mime" */
export function formatPokemonName(name: string): string {
  return name
    .split(/[-\s]/)
    .map(capitalize)
    .join(' ')
}

/** 1 -> "N°001" */
export function formatPokemonNumber(id: number): string {
  return `N°${String(id).padStart(3, '0')}`
}

/** PokeAPI weight is in hectograms (1 hg = 0.1 kg) */
export function formatWeightKg(hectograms: number): number {
  return Math.round(hectograms) / 10
}

/** PokeAPI height is in decimetres (1 dm = 0.1 m) */
export function formatHeightM(decimetres: number): number {
  return Math.round(decimetres) / 10
}

export function extractIdFromUrl(url: string): number {
  const match = url.match(/\/(\d+)\/?$/)
  return match ? Number(match[1]) : 0
}
