// src/router.ts
import { createRouter, createWebHistory } from 'vue-router'

import { supabase } from './utils'

import HomeView from './views/Home/Home.vue'
import LoginView from './views/Login/Login.vue'
import MyProgramView from './views/Program/MyProgram.vue'
import ProfileView from './views/Profile/Profile.vue'
import ProgrammationView from './views/Programmation/Programmation.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/my-program',
    name: 'my-program',
    component: MyProgramView
  },
  {
    path: '/programmation',
    name: 'programmation',
    component: ProgrammationView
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
  routes
})

router.beforeEach(async (to) => {
  if (!to.meta.requiresAuth) return

  const { data } = await supabase.auth.getSession()

  if (!data.session) {
    return { path: "/login", query: { redirect: to.fullPath } }
  }
})
