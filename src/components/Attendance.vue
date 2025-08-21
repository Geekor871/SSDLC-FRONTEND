<template>
  <div class="attendance" style="text-align: center">
    <h2>Mis Asistencias</h2>
    <button @click="handleCheckIn">Registrar Entrada</button>

    <ul>
      <li v-for="a in attendances" :key="a.id">
        {{ a.date }} - Entrada: {{ a.check_in }} | Salida:
        {{ a.check_out ? a.check_out : 'Pendiente' }}
        <button v-if="!a.check_out" @click="handleCheckOut(a.id)">Registrar Salida</button>
      </li>
    </ul>
  </div>
</template>

<script>
import { checkIn, checkOut, getMyAttendances } from '@/attendanceService.js'

export default {
  name: 'Attendance',
  data() {
    return {
      attendances: [],
    }
  },
  methods: {
    async loadAttendances() {
      try {
        // Tomar token del store o localStorage
        const token = this.token || localStorage.getItem('token')
        if (!token) {
          alert('No hay token válido, inicia sesión primero.')
          return
        }

        const res = await getMyAttendances(token)
        this.attendances = res.data
      } catch (error) {
        console.error('Error al cargar asistencias:', error.response?.data || error.message)
        alert('No se pudieron cargar las asistencias. Revisa tu conexión o inicia sesión de nuevo.')
      }
    },
    async handleCheckIn() {
      try {
        const token = this.token || localStorage.getItem('token')
        if (!token) {
          alert('No tienes un token válido, inicia sesión primero.')
          return
        }

        await checkIn(token)
        await this.loadAttendances()
        alert('Entrada registrada correctamente ✅')
      } catch (error) {
        console.error('Error al registrar entrada:', error.response?.data || error.message)
        alert('Ocurrió un error al registrar tu entrada. Revisa tu conexión o vuelve a intentarlo.')
      }
    },
    async handleCheckOut(id) {
      try {
        const token = this.token || localStorage.getItem('token')
        if (!token) {
          alert('No tienes un token válido, inicia sesión primero.')
          return
        }

        await checkOut(id, token)
        await this.loadAttendances()
        alert('Salida registrada correctamente ✅')
      } catch (error) {
        console.error('Error al registrar salida:', error.response?.data || error.message)
        alert('Ocurrió un error al registrar tu salida. Revisa tu conexión o vuelve a intentarlo.')
      }
    },
  },
  mounted() {
    this.loadAttendances()
  },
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
