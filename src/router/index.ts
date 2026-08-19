import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'splash',
      component: () => import('@/views/SplashView.vue'),
    },
    {
      path: '/onboarding',
      name: 'onboarding',
      component: () => import('@/views/OnboardingView.vue'),
    },
    {
      path: '/',
      component: MainLayout,
      children: [
        {
          path: 'pokedex',
          name: 'pokedex',
          component: () => import('@/views/PokedexView.vue'),
        },
        {
          path: 'pokedex/:name',
          name: 'pokemon-detail',
          component: () => import('@/views/PokemonDetailView.vue'),
        },
        {
          path: 'favoritos',
          name: 'favoritos',
          component: () => import('@/views/FavoritesView.vue'),
        },
        {
          path: 'regiones',
          name: 'regiones',
          component: () => import('@/views/ComingSoonView.vue'),
          meta: { title: 'Regiones' },
        },
        {
          path: 'perfil',
          name: 'perfil',
          component: () => import('@/views/ComingSoonView.vue'),
          meta: { title: 'Perfil' },
        },
      ],
    },
    { path: '/:pathMatch(.*)*', redirect: '/pokedex' },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
