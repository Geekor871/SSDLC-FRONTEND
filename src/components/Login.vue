<template>
  <div class="main-container" style="text-align: center">
    <form @submit.prevent="handleLogin">
      <h1>Bienvenido!</h1>
      <h1>Por favor, inicia sesion</h1>
      <br />
      <input v-model="email" type="email" placeholder="Email" required /> <br />
      <input v-model="password" type="password" placeholder="Contraseña" required /> <br />
      <br />
      <button type="Submit">Iniciar Sesión</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const email = ref('')
const password = ref('')
const router = useRouter()
const userStore = useUserStore()

const handleLogin = async () => {
  try {
    await userStore.login({ email: email.value, password: password.value })
    await userStore.fetchUser()
    router.push('/main')
  } catch (error) {
    console.error('Error al iniciar sesión:', error)
    alert('Login Fallido. Revisa tus credenciales.')
  }
}
</script>

<style scoped>
.main-container {
  text-align: center;
  margin-top: 50px;
}

.button-group {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
}

button {
  padding: 12px 24px;
  font-size: 16px;
  cursor: pointer;
  border-radius: 8px;
  border: none;
  background-color: #0c540d;
  color: white;
  transition: 0.3s;
}

button:hover {
  background-color: #084d14;
}
</style>
