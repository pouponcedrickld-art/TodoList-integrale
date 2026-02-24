import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

import LoginView from '@/views/LoginView.vue'
import DashboardView from '@/views/DashboardView.vue'
import TrashView from '@/views/TrashView.vue'
import BoardView from '@/views/BoardView.vue'
import NotFoundView from '@/views/NotFoundView.vue'

const routes = [
  { path: '/', component: DashboardView, meta: { requiresAuth: true } },
  { path: '/login', component: LoginView },
  { path: '/trash', component: TrashView, meta: { requiresAuth: true } },
  { path: '/board', component: BoardView, meta: { requiresAuth: true } },
  { path: '/:pathMatch(.*)*', component: NotFoundView },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()  // ok si Pinia est installé via app.use(pinia)

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})

export default router
