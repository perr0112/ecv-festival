// src/router.ts
import { createRouter, createWebHistory } from 'vue-router'
import MyProgramView from './views/MyProgram.vue'
import ProgrammationView from './views/Programmation.vue'

// Si tu as déjà un composant HomeView, importe-le,
// sinon on peut pointer vers ton composant principal pour tester.
const routes = [
  {
    path: '/my-program',
    name: 'my-program',
    component: MyProgramView
  },
  {
    path: '/programmation',
    name: 'programmation',
    component: ProgrammationView
  }
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})