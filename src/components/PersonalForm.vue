<template>
  <div class="center-wrapper">
    <div class="form-container">
      <h1>Alta de Personal</h1>
      <form @submit.prevent="submitForm">
        <label>
          Nombre:
          <input v-model="form.name" type="text" required />
        </label>

        <label>
          Correo:
          <input v-model="form.email" type="email" required />
        </label>

        <label>
          Número:
          <input v-model="form.number" type="text" />
        </label>

        <label>
          Departamento:
          <input v-model="form.department" type="text" />
        </label>

        <label>
          Contraseña:
          <input v-model="form.password" type="password" required />
        </label>

        <button type="submit">Guardar</button>
      </form>

      <p v-if="message" class="message">{{ message }}</p>
      <pre v-if="error">{{ error }}</pre>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from '@/api/axios'

const form = ref({
  name: '',
  email: '',
  number: '',
  department: '',
  password: '',
})

const message = ref('')
const error = ref('')

const submitForm = async () => {
  message.value = ''
  error.value = ''

  try {
    await axios.post('/api/personals', form.value)
    message.value = 'Personal registrado correctamente'
    form.value = { name: '', email: '', number: '', department: '', password: '' }
  } catch (err) {
    console.error(err.response?.data ?? err)
    error.value = JSON.stringify(err.response?.data ?? err, null, 2)
    message.value = 'Error al registrar el personal'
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

.form-container {
  width: 100%;
  max-width: 550px;
  background: #ffffffcc;
  padding: 3rem;
  border-radius: 16px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
  text-align: center;
}

.form-container h1 {
  font-size: 2rem;
  color: #0b6d5c;
  margin-bottom: 2rem;
}

label {
  display: block;
  margin-bottom: 1.5rem;
  font-weight: 600;
  color: #333;
  text-align: left;
  font-size: 1.1rem;
}

label input {
  display: block;
  width: 100%;
  margin-top: 0.5rem;
  padding: 1rem;
  font-size: 1.1rem;
  border: 1px solid #555;
  border-radius: 10px;
  background-color: #f3f3f3;
  color: #111;
  transition:
    border 0.3s,
    background-color 0.3s;
}

label input:focus {
  border-color: #0b6d5c;
  outline: none;
  background-color: #fff;
}

button {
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

button:hover {
  background-color: #0a5a49;
}

.message {
  margin-top: 1.5rem;
  color: green;
  font-weight: 500;
  font-size: 1.1rem;
}

pre {
  background: #f3f3f3;
  padding: 0.5rem;
  margin-top: 1rem;
  overflow-x: auto;
  border-radius: 8px;
}
</style>
