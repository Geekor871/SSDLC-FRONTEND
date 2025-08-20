import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/components/Login.vue'
import Incidences from '@/views/Incidences.vue'
import PersonalView from '@/views/PersonalView.vue'
import { useUserStore } from '@/stores/user'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/incidences', component: Incidences, meta: { requiresAuth: true } },
  { path: '/personal', component: PersonalView, meta: { requiresAuth: true } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Protege las rutas
router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()

  // Si aún no tenemos info del usuario, intentamos obtenerla
  if (!userStore.user && userStore.token) {
    await userStore.fetchUser()
  }

  if (to.meta.requiresAuth && !userStore.user) {
    return next('/login')
  }

  next()
})

export default router
