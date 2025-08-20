<template>
  <div>
    <router-view />
    <button v-if="userStore.user" @click="logout" class="logout-button">Cerrar Sesión</button>
  </div>
</template>

<script setup>
import { useUserStore } from './stores/user'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const router = useRouter()

const logout = async () => {
  await userStore.logout()
  router.push('/login')
}
</script>

<style>
.logout-button {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background-color: #e11d48;
  color: white;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
</style>
