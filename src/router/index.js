import { createRouter, createWebHistory } from 'vue-router'
 import { useAuthStore } from '@/stores/authStore'

import LoginView from '@/views/LoginView.vue'
import DashboardView from '@/views/DashboardView.vue'
import TrashView from '@/views/TrashView.vue'
import NotFoundView from '@/views/NotFoundView.vue'




const routes = [
  {
    path: '/',
    component: DashboardView, 
    meta: { requiresAuth: true }}, 

  { path: '/login', 
  component: LoginView },
  { path: '/trash', 
    component: TrashView, 
    meta: { requiresAuth: true } },
    
  { path: '/:pathMatch(.*)*', 
  component: NotFoundView }, 
]


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  // Vérifier si la route nécessite une authentification
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    // Si l'utilisateur n'est pas authentifié, rediriger vers la page de login
    next('/login')
  } else {
    next() // Sinon, continuer vers la route demandée
  }
})
export default router
