import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'henrykrieger',
      component: () => import('../views/HenryKrieger.vue'),
    }
  ],
})

export default router
