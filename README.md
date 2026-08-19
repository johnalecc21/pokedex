# Pokédex — Prueba Técnica Front End (Vue.js)

Pokédex con lista de favoritos, construida para la prueba técnica de Front End de Global66. Consume [pokeapi.co](https://pokeapi.co/) usando únicamente los dos endpoints indicados en el enunciado (`GET /pokemon` y `GET /pokemon/{name}`) y persiste los favoritos en el store de Vue (Pinia + `localStorage`), sin backend propio.

## Stack y por qué

| Herramienta | Motivo |
|---|---|
| **Vue 3** (`<script setup>`, Composition API) + **TypeScript** | Framework pedido en el enunciado; Composition API + TS da mejor tipado e inferencia en composables/stores que Options API. |
| **Vite** | Scaffolding y dev server estándar del ecosistema Vue actual. |
| **Vue Router 4** | Rutas anidadas: `MainLayout` envuelve Pokedex/Detalle/Favoritos/Regiones/Perfil con la navegación (bottom nav en mobile, sidebar en desktop), mientras Splash y Onboarding quedan fuera de ese layout. |
| **Pinia** + `pinia-plugin-persistedstate` | Store de Vue pedido explícitamente para favoritos; el plugin de persistencia evita escribir a mano el `watch` + `localStorage.setItem`/`getItem`. |
| **Tailwind CSS** | Permite igualar con precisión spacing/colores/tipografía del diseño sin escribir CSS a mano por componente. |
| **`fetch` nativo** envuelto en `services/http.ts` | Solo se consumen 2 endpoints; una librería HTTP (axios) no se justifica. El wrapper da timeout, parseo JSON y un único tipo de error (`HttpError`). |
| **`@lucide/vue`** | Set de iconos consistente. No tuve acceso de edición al archivo de Figma (solo lectura denegada), así que no pude exportar los assets vectoriales originales — ver nota más abajo. |
| **Vitest + @vue/test-utils + jsdom** | Unit tests (parte opcional del enunciado). |

## Nota sobre fidelidad visual

No tuve acceso de **edición** al archivo de Figma (el enlace compartido solo permitía lectura/comentarios), por lo que no pude exportar los assets vectoriales originales (ilustraciones de onboarding, íconos, silueta de "ghost" en el estado de error, etc.). Reconstruí la interfaz a partir de las capturas de pantalla compartidas del flujo completo (Splash, Onboarding, Pokedex, Detalle, Favoritos, estados vacío/error, Regiones/Perfil), usando:

- La misma paleta de colores por tipo de Pokémon (chart de colores estándar de la comunidad).
- Los mismos textos y estructura de cada pantalla.
- Iconos de `lucide` como reemplazo fiel-pero-genérico de las ilustraciones originales (no reproducibles sin el asset export).

## Decisiones de datos — pensando en "gran cantidad de data"

El enunciado limita la app a dos llamados, y la PokeAPI tiene más de 1300 Pokémon. La estrategia:

1. **Índice liviano una sola vez**: al iniciar (durante el splash) se pide `GET /pokemon?limit=100000&offset=0`, que solo trae `{name, url}` (~50 KB). Se cachea en `stores/pokemon.store.ts` y nunca se vuelve a pedir — es la base para búsqueda y paginación.
2. **Detalle bajo demanda**: `GET /pokemon/{name}` solo se pide para los Pokémon que realmente se van a **mostrar**, de a 20 por página, disparado por **scroll infinito** (`IntersectionObserver` vía `useInfiniteScroll`). Cada detalle se cachea en memoria (`Map`) y nunca se refetchea — volver de un detalle a la lista no vuelve a golpear la red.
3. **Búsqueda**: filtra el índice de nombres en el cliente (substring) y pagina igual que el modo de exploración — la PokeAPI no ofrece búsqueda por nombre en `/pokemon`.
4. **Filtro por tipo**: se aplica como predicado sobre los Pokémon cuyo detalle ya se cargó. El loader de paginación (`usePokemonBrowser`) sigue trayendo páginas automáticamente hasta llenar una página de resultados que matcheen o agotar el índice, con un tope de seguridad por llamada (`MAX_SCANNED_PER_CALL`) para no disparar una ráfaga descontrolada de requests si el tipo filtrado es poco frecuente en ese tramo del índice. Esto evita depender de un tercer endpoint (`/type/{name}`).
5. **Debilidades** (`Debilidades` en el detalle): se calculan con una tabla de efectividad de tipos **estática** (`utils/typeEffectiveness.ts`, sin llamada a red) — es dato de juego fijo, no algo que dependa de la API.
6. **Favoritos**: se guarda el snapshot ya cargado (id, nombre, sprite, tipos) directamente en el store persistido — la vista de Favoritos nunca vuelve a pedir nada a la red.

### Sobre "Categoría" y el género del Pokémon

El diseño de detalle muestra "Categoría" (p. ej. "Semilla") y una barra de género — ambos dependen de `GET /pokemon-species/{id}`, un **tercer** endpoint que el enunciado no contempla. Para respetar el límite de dos llamados:

- Reemplacé "Categoría" por **"Exp. base"** (`base_experience`, ya viene en `/pokemon/{name}`).
- Reemplacé la barra de género por **"Estadísticas base"** (PS/Ataque/Defensa/Velocidad desde `stats`, también incluido en el mismo endpoint) — mantiene el mismo lenguaje visual (barras proporcionales) pero con datos que sí están disponibles sin llamadas extra.

## Arquitectura

```
src/
  types/pokemon.ts          # tipos crudos de la API + modelo de dominio (PokemonSummary/PokemonDetail)
  services/
    http.ts                 # wrapper de fetch: timeout + parseo + HttpError
    pokemonApi.ts            # habla con pokeapi.co y mapea a los tipos de dominio
  stores/
    pokemon.store.ts        # cache: índice de nombres + detalles ya fetch-eados
    favorites.store.ts      # favoritos, persistido con pinia-plugin-persistedstate
  composables/
    usePokemonBrowser.ts     # orquesta paginación + búsqueda + filtro por tipo
    useInfiniteScroll.ts     # IntersectionObserver reutilizable
    useClipboard.ts          # copiar al portapapeles con fallback a execCommand
    useSwipeToDelete.ts       # gesto swipe (pointer events) para Favoritos
    useOnboarding.ts          # flag de onboarding visto, en localStorage
  utils/
    formatters.ts, typeColors.ts, typeEffectiveness.ts
  components/
    ui/       # BaseButton, BaseInput, BaseModal, TypeBadge, PokeballSpinner, EmptyState...
    pokemon/  # PokemonCard, PokemonList, FavoriteCard, FilterModal
    layout/   # BottomNav (mobile), SideNav (desktop), navTabs.ts (tabs compartidas por ambos)
  layouts/
    MainLayout.vue           # arma el shell con nav + <RouterView />
  views/      # SplashView, OnboardingView, PokedexView, PokemonDetailView, FavoritesView, ComingSoonView
```

Separación deliberada: `pokemon.store` es solo una **caché** (single responsibility); la orquestación de paginación/búsqueda/filtro vive en el composable `usePokemonBrowser`, no en el store — así el store se puede reutilizar (p. ej. en el detalle) sin arrastrar el estado de un listado concreto.

`Regiones` y `Perfil` reutilizan el mismo componente `ComingSoonView.vue` (DRY) parametrizado por `route.meta.title`, tal como se ven en el diseño ("¡Muy pronto disponible!"). El mismo criterio aplica a `navTabs.ts`: la lista de tabs vive en un solo lugar y la consumen tanto `BottomNav` como `SideNav`.

## Responsive: de mobile a desktop

El diseño de Figma era mobile-only (una tarjeta de 430px). Lo adapté a desktop/web sin tocar la experiencia mobile — por debajo del breakpoint `md` (768px) todo se ve igual que en el diseño original:

- **Navegación**: bottom nav en mobile → sidebar fijo en desktop (`SideNav.vue`), compartiendo la misma fuente de tabs.
- **Listas** (Pokedex/Favoritos): de una columna a una grilla responsive (hasta 4 columnas en pantallas grandes).
- **Detalle**: de apilado a dos columnas (hero fijo a la izquierda, info a la derecha) desde `md`.
- **Modal de filtro**: de hoja inferior (bottom sheet) a diálogo centrado desde `md`.
- **Favoritos**: el swipe-to-delete (gesto táctil) se complementa con un botón de eliminar siempre visible en desktop, ya que arrastrar con mouse no es un patrón descubrible.

Todo resuelto con clases responsive de Tailwind (`md:`, `lg:`, `xl:`) — mismo componente, sin JavaScript adicional ni breakpoints manejados a mano.

## Cómo correr el proyecto

```bash
npm install
npm run dev          # http://localhost:5173
npm run build         # type-check + build de producción
npm run test          # unit tests (Vitest)
npm run test:coverage # unit tests con cobertura
npm run type-check    # solo type-check
```

## Funcionalidades cubiertas

- Splash con pokébola animada en CSS + prefetch del índice de nombres.
- Onboarding (2 pasos) con flag persistido para no repetirlo.
- Pokedex: búsqueda, filtro por tipo (bottom sheet), scroll infinito, estado de carga, estado vacío, estado de error con reintento.
- Detalle: peso/altura/exp. base/habilidad, estadísticas base, debilidades, favorito y **compartir** (copia `Nombre, Tipo(s), Peso, Altura, Habilidad` al portapapeles).
- Favoritos: persistidos en el store de Vue (localStorage), swipe-to-delete.
- Regiones / Perfil: placeholders "Próximamente" fieles al diseño.
- Responsive: sidebar + grilla multi-columna en desktop, manteniendo intacta la experiencia mobile original (ver sección "Responsive" arriba).
- Unit tests sobre stores, servicio de API, composable de paginación/búsqueda/filtro, utilidades y componentes clave (`PokemonCard`, `FilterModal`).
