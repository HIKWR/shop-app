import CarritoView from '@/views/CarritoView.vue'
import HomeView from '@/views/HomeView.vue'
import { createRouter, createWebHistory } from 'vue-router'
import { estaAutenticado } from '@/services/auth'
import AuthenticationView from '@/views/AuthenticationView.vue'
import { auth } from '@/firebase/config'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: HomeView,
    },
    {
      path: '/carrito',
      component: CarritoView,
      meta: {requiresLogin: true}
    },
    {
      path: '/authentication',
      component: AuthenticationView,
    }
  ]
})

router.beforeEach((to, from, next) => {
    if (to.meta.requiresLogin && !auth.currentUser) {
      next('/authentication')
    } else {
        next()
    }
})

export default router
