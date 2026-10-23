// src/router.ts
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/Home.vue'
import LoginView from './views/Login.vue'
import MyProgramView from './views/MyProgram.vue'
import ProgrammationView from './views/Programmation.vue'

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
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})