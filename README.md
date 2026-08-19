# Pokédex — Prueba Técnica Front End (Vue.js)

App de Pokédex con lista de favoritos, hecha para la prueba técnica de Global66. Vue 3 + TypeScript, consumiendo pokeapi.co con los dos endpoints que pedía el enunciado (lista de Pokémon y detalle por nombre).

## Por qué elegí cada cosa

Vue 3 era obligatorio por el enunciado, así que ahí no había mucho que decidir. El resto del stack sí lo fui armando a propósito:

**TypeScript** en vez de JS puro. La respuesta de PokeAPI trae bastantes campos por Pokémon (sprites, stats, abilities, types...), y prefiero que el editor me avise si en algún lado escribo mal un nombre de campo, en vez de enterarme con la consola del navegador abierta.

**Composition API con `<script setup>`**, no Options API. Es lo que recomienda Vue 3 para proyectos nuevos, y sobre todo me deja sacar lógica repetida a composables — toda la paginación/búsqueda/filtro de la Pokedex vive en un solo `usePokemonBrowser.ts` en vez de estar copiada en cada vista que la necesita.

**Pinia**, tal cual pedía el enunciado ("persistas la data en el store de Vue"). Para los favoritos uso `pinia-plugin-persistedstate`, que sincroniza el store con localStorage solo; me ahorré escribir el watch a mano.

**Tailwind** para los estilos. Con un diseño que hay que igualar con cierta precisión (spacing, colores por tipo de Pokémon, etc.) me resultó más rápido que ir armando archivos .css por componente.

**fetch nativo en vez de axios.** Son solo dos endpoints — traer una librería HTTP completa para eso me pareció de más. Hice un wrapper chiquito (`services/http.ts`, no llega a 35 líneas) que maneja timeout y devuelve un error tipado.

**Vitest** para los tests porque ya viene integrado con Vite, cero configuración extra.

Para los íconos usé `@lucide/vue`. Un detalle importante acá: no tuve acceso de *edición* al archivo de Figma que me compartieron (era de solo lectura), así que no pude exportar los assets originales del diseño. Terminé reconstruyendo las pantallas a partir de capturas que me pasaron, y en los lugares donde el diseño tenía ilustraciones custom (onboarding, estados vacíos, el "ghost" del error) usé íconos genéricos que se acercan a la idea pero no son una copia exacta.

## Lo de "pensar en gran cantidad de data"

Esta fue la parte que más pensé antes de escribir código. La PokeAPI tiene más de 1300 Pokémon, y el enunciado deja claro que solo hacen falta dos llamados — así que la solución obvia de "traigo todo y filtro en el front" no era una opción.

Cómo quedó resuelto:

1. Al abrir la app pido una sola vez el índice completo de nombres (`GET /pokemon?limit=100000`). Esa respuesta pesa poco porque solo trae `{name, url}`, sin sprites ni tipos — unos 50kb. Queda en el store y no se vuelve a pedir en toda la sesión.
2. El detalle de cada Pokémon (`GET /pokemon/{name}`) recién se pide cuando ese Pokémon va a aparecer en pantalla, de a 20, con scroll infinito. Cada detalle que ya se pidió queda en una caché en memoria — si entrás al detalle y volvés a la lista, no se repite el llamado.
3. La búsqueda filtra ese índice de nombres del lado del cliente, porque la API no tiene un endpoint de búsqueda por texto.
4. El filtro por tipo se aplica sobre los Pokémon cuyo detalle ya se cargó. Si filtrás por un tipo que aparece poco en ese tramo del índice, el loader sigue trayendo páginas hasta juntar resultados (con un tope para que no se dispare a pedir cientos de detalles de golpe si el tipo es raro).
5. Las debilidades de cada Pokémon se calculan con una tabla de efectividad de tipos fija en el código (`utils/typeEffectiveness.ts`) — es dato de juego que no cambia, así que no tiene sentido pedirlo por red.

Con esto evito tres cosas: pedir 1300 detalles de entrada, volver a pedir algo que ya tengo, y necesitar un tercer endpoint solo para poder filtrar por tipo.

Hay una decisión de diseño que vale la pena aclarar acá: en el Figma, la pantalla de detalle mostraba "Categoría" (por ejemplo "Semilla") y una barra de género. Ambos datos solo existen en `/pokemon-species/{id}`, que sería un tercer endpoint — y el enunciado es explícito con que alcanza con dos. En vez de agregarlo, cambié esos dos campos por "Exp. base" y "Estadísticas base" (PS/Ataque/Defensa/Velocidad), que ya vienen en el mismo endpoint de detalle. Mantiene el mismo tipo de información visual (tarjetas y barras) sin salirme de los llamados permitidos.

## Cómo está organizado

La idea fue separar "quién habla con la API", "quién guarda el estado" y "quién dibuja la pantalla", para no terminar con lógica de red mezclada dentro de un componente:

- `services/` habla con pokeapi.co y traduce lo que devuelve a un modelo propio — ningún componente conoce los nombres de campo tal cual vienen de la API.
- `stores/` (Pinia) cachea lo que ya se pidió. El store de Pokémon no sabe nada de paginación ni de búsqueda, solo guarda índice y detalles.
- `composables/` tiene la lógica reutilizable: paginación + búsqueda + filtro (`usePokemonBrowser`), copiar al portapapeles, el gesto de swipe para borrar un favorito, el scroll infinito.
- `components/` y `views/` renderizan y reaccionan a lo que hace el usuario, nada más.

```
src/
  types/pokemon.ts      # tipos de la API + modelo propio (PokemonSummary/PokemonDetail)
  services/              # http.ts (fetch + timeout + error) y pokemonApi.ts (mapea a mi modelo)
  stores/                 # pokemon.store.ts (caché) y favorites.store.ts (persistido)
  composables/            # usePokemonBrowser, useInfiniteScroll, useClipboard, useSwipeToDelete, useOnboarding
  utils/                  # formatters, typeColors, typeEffectiveness
  components/
    ui/       # BaseButton, BaseInput, BaseModal, TypeBadge, PokeballSpinner, EmptyState...
    pokemon/  # PokemonCard, PokemonList, FavoriteCard, FilterModal
    layout/   # BottomNav (mobile), SideNav (desktop), navTabs.ts
  layouts/MainLayout.vue
  views/                  # SplashView, OnboardingView, PokedexView, PokemonDetailView, FavoritesView, ComingSoonView
```

Esta separación también evitó bastante código repetido: `Regiones` y `Perfil` terminaron siendo la misma pantalla (`ComingSoonView.vue`), solo cambia el título que le llega por `route.meta`. Y la lista de tabs del nav vive en un solo archivo (`navTabs.ts`) que usan tanto el bottom nav de mobile como el sidebar de desktop.

## Responsive

El diseño que me pasaron era solo para mobile (una tarjeta centrada de 430px). Lo adapté para que funcione en desktop también, sin tocar la versión mobile: abajo de los 768px se ve exactamente igual al diseño original; de ahí para arriba, el bottom nav pasa a ser un sidebar fijo, las listas dejan de ser una columna y pasan a una grilla, el detalle se parte en dos columnas (imagen a la izquierda, info a la derecha), y el modal de filtro deja de subir desde abajo para centrarse como un diálogo normal. Todo resuelto con los breakpoints de Tailwind, sin duplicar ningún componente.

## Correr el proyecto

```bash
npm install
npm run dev            # http://localhost:5173
npm run build           # type-check + build de producción
npm run test            # unit tests con Vitest
npm run test:coverage
```

## Qué cubre

- Splash + onboarding de 2 pasos (no se repite después de la primera vez, queda guardado en localStorage).
- Pokedex con búsqueda, filtro por tipo, scroll infinito y sus estados de carga / error / vacío.
- Detalle con favorito y botón de compartir (copia nombre, tipos, peso, altura y habilidad al portapapeles).
- Favoritos persistidos sin backend — swipe para borrar en mobile, botón fijo en desktop.
- Regiones y Perfil como "próximamente", igual que en el diseño.
- Unit tests para los stores, el servicio de API, el composable de paginación/búsqueda/filtro y algunos componentes clave.
