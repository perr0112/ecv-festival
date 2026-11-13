// src/router.ts
import { createRouter, createWebHistory } from 'vue-router'
import { toast } from 'vue-sonner'

import { useFestivalStore } from './stores/festival'
import { useLoaderStore } from './stores/loader'
import { supabase } from './utils'

import CartView from './views/Cart/Cart.vue'
import HomeView from './views/Home/Home.vue'
import LoginView from './views/Login/Login.vue'
import MyProgramView from './views/Program/MyProgram.vue'
import ProfileView from './views/Profile/Profile.vue'
import ProgrammationView from './views/Programmation/Programmation.vue'
import SpeakersView from './views/Speakers/Speakers.vue'

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean
    preload?: () => Promise<unknown>
  }
}

const preloadFestival = () => useFestivalStore().preload()

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/my-program',
    name: 'my-program',
    component: MyProgramView,

    meta: {
      requiresAuth: true,
    }
  },
  {
    path: '/cart',
    name: 'cart',
    component: CartView,

    meta: {
      requiresAuth: true,
      preload: preloadFestival,
    }
  },
  {
    path: '/programmation',
    name: 'programmation',
    component: ProgrammationView,

    meta: {
      preload: preloadFestival,
    }
  },
  {
    path: '/speakers',
    name: 'speakers',
    component: SpeakersView,

    meta: {
      preload: preloadFestival,
    }
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView
  },
  {
    path: '/profile',
    name: 'profile',
    component: ProfileView,

    meta: {
      requiresAuth: true,
    }
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: (to, from, savedPosition) => {
    if (savedPosition) return savedPosition

    if (to.path === from.path) return false

    return { top: 0 }
  },
})

router.beforeEach(async (to) => {
  if (!to.meta.requiresAuth) return

  const { data } = await supabase.auth.getSession()

  if (!data.session) {
    return { path: "/login", query: { redirect: to.fullPath } }
  }
})

router.beforeResolve(async (to, from) => {
  if (!to.meta.preload) return

  if (from.matched.length && to.path === from.path) return

  const loader = useLoaderStore()
  loader.start()

  try {
    await to.meta.preload()
  } catch {
    toast.error("Impossible de charger les données, veuillez réessayer.")
  } finally {
    loader.stop()
  }
})
