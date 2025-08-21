<template>
  <div class="main-container">
    <form @submit.prevent="handleLogin" class="login-form">
      <h1>Bienvenido!</h1>
      <p>Por favor, inicia sesión</p>

      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="password" type="password" placeholder="Contraseña" required />

      <button type="submit">Iniciar Sesión</button>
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
/* Fondo degradado y centrado */
.main-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  font-family: 'Arial', sans-serif;
}

/* Formulario con sombra y bordes redondeados */
.login-form {
  background-color: white;
  padding: 40px 30px;
  border-radius: 12px;
  box-shadow: 0px 10px 25px rgba(0, 0, 0, 0.15);
  width: 100%;
  max-width: 400px;
  text-align: center;
}

.login-form h1 {
  margin-bottom: 10px;
  color: #2d3436;
}

.login-form p {
  margin-bottom: 30px;
  color: #636e72;
}

/* Inputs modernos */
.login-form input {
  width: 100%;
  padding: 12px 15px;
  margin-bottom: 20px;
  border: 1px solid #dfe6e9;
  border-radius: 8px;
  font-size: 16px;
  transition: 0.3s;
}

.login-form input:focus {
  outline: none;
  border-color: #6ab04c;
  box-shadow: 0 0 5px rgba(106, 176, 76, 0.5);
}

/* Botón con efecto hover */
.login-form button {
  width: 100%;
  padding: 12px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  border-radius: 8px;
  border: none;
  color: white;
  background: #6ab04c;
  transition: all 0.3s ease;
}

.login-form button:hover {
  background: #4caf2c;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}
</style>
