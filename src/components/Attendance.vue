<template>
  <div class="attendance-container">
    <h2>Mis Asistencias</h2>
    <button class="primary-btn" @click="handleCheckIn">Registrar Entrada</button>

    <ul class="attendance-list">
      <li v-for="a in attendances" :key="a.id">
        <span class="attendance-date">{{ a.date }}</span> - 
        Entrada: <strong>{{ a.check_in }}</strong> | 
        Salida: <strong>{{ a.check_out ? a.check_out : 'Pendiente' }}</strong>
        <button 
          v-if="!a.check_out" 
          class="secondary-btn" 
          @click="handleCheckOut(a.id)">
          Registrar Salida
        </button>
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
        const token = this.token || localStorage.getItem('token')
        if (!token) return alert('No hay token válido, inicia sesión primero.')

        const res = await getMyAttendances(token)
        this.attendances = res.data
      } catch (error) {
        console.error('Error al cargar asistencias:', error.response?.data || error.message)
        alert('No se pudieron cargar las asistencias.')
      }
    },
    async handleCheckIn() {
      try {
        const token = this.token || localStorage.getItem('token')
        if (!token) return alert('No tienes un token válido.')

        await checkIn(token)
        await this.loadAttendances()
        alert('Entrada registrada correctamente ✅')
      } catch (error) {
        console.error('Error al registrar entrada:', error.response?.data || error.message)
        alert('Ocurrió un error al registrar tu entrada.')
      }
    },
    async handleCheckOut(id) {
      try {
        const token = this.token || localStorage.getItem('token')
        if (!token) return alert('No tienes un token válido.')

        await checkOut(id, token)
        await this.loadAttendances()
        alert('Salida registrada correctamente ✅')
      } catch (error) {
        console.error('Error al registrar salida:', error.response?.data || error.message)
        alert('Ocurrió un error al registrar tu salida.')
      }
    },
  },
  mounted() {
    this.loadAttendances()
  },
}
</script>

<style scoped>
.attendance-container {
  max-width: 600px;
  margin: 50px auto;
  padding: 30px;
  background-color: #393939;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.08);
  text-align: center;
  font-family: Arial, sans-serif;
}

.attendance-container h2 {
  margin-bottom: 25px;
  color: #ffffff;
}

.primary-btn {
  padding: 12px 28px;
  font-size: 16px;
  font-weight: bold;
  border-radius: 8px;
  border: none;
  background-color: #0c540d;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-bottom: 20px;
}

.primary-btn:hover {
  background-color: #084d14;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

.attendance-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.attendance-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 15px;
  margin-bottom: 12px;
  border: 1px solid #dfe6e9;
  border-radius: 8px;
}

.attendance-date {
  font-weight: bold;
}

.secondary-btn {
  padding: 6px 12px;
  font-size: 14px;
  border-radius: 6px;
  border: none;
  background-color: #0984e3;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.secondary-btn:hover {
  background-color: #065f9c;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}
</style>
