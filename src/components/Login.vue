<template>
  <div class="center-wrapper">
    <div class="login-container">
      <h1>Iniciar Sesión</h1>
      <form @submit.prevent="handleLogin">
        <input v-model="email" type="email" placeholder="Email" required />
        <input v-model="password" type="password" placeholder="Contraseña" required />
        <button type="submit">Iniciar Sesión</button>
      </form>
    </div>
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
    router.push('/personal')
  } catch (error) {
    console.error('Error al iniciar sesión:', error)
    alert('Login Fallido. Revisa tus credenciales.')
  }
}
</script>

<style scoped>
.center-wrapper {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #d4e9e2, #f7f7f7);
  padding: 1rem;
}

.login-container {
  width: 100%;
  max-width: 450px;
  background: #ffffffcc;
  padding: 3rem;
  border-radius: 16px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
  text-align: center;
}

.login-container h1 {
  font-size: 2rem;
  color: #0b6d5c;
  margin-bottom: 2rem;
}

.login-container input {
  width: 100%;
  margin-bottom: 1.5rem;
  padding: 1rem;
  font-size: 1.1rem;
  border: 1px solid #ccc;
  border-radius: 10px;
  transition: border 0.3s;
}

.login-container input:focus {
  border-color: #0b6d5c;
  outline: none;
}

.login-container button {
  width: 100%;
  background-color: #0b6d5c;
  color: white;
  padding: 1rem;
  font-size: 1.2rem;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.3s;
}

.login-container button:hover {
  background-color: #0a5a49;
}
</style>
