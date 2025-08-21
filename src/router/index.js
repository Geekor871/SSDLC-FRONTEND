import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/components/Login.vue'
import Attendance from '@/components/Attendance.vue'
import Incidences from '@/views/Incidences.vue'
import GenerateIncidence from '@/components/GenerateIncidence.vue'
import CreateUser from '@/components/CreateUser.vue'
import Main from '@/components/main.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/main', component: Main },
  { path: '/incidences', component: Incidences },
  { path: '/generate_incidence', component: GenerateIncidence },
  { path: '/create-user', component: CreateUser },
  {
    path: '/attendance',
    name: 'Attendance',
    component: Attendance,
    props: (route) => ({ token: localStorage.getItem('token') }),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
