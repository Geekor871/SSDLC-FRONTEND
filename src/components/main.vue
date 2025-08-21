<template>
  <div class="main-container">
    <h1>Escoge una opción</h1>
    <div class="button-group">
      <button @click="goToIncidences" class="btn incidences">Incidencias</button>
      <button @click="goToAttendance" class="btn attendance">Asistencia</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goToIncidences = () => {
  router.push('/incidences')
}

const goToAttendance = () => {
  router.push('/attendance')
}
</script>

<style scoped>
/* Fondo y centrado */
.main-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  font-family: 'Arial', sans-serif;
  text-align: center;
}

.main-container h1 {
  color: #ffffff;
  margin-bottom: 40px;
}

/* Grupo de botones */
.button-group {
  display: flex;
  gap: 20px;
}

/* Estilo común para botones */
.btn {
  padding: 15px 30px;
  font-size: 18px;
  font-weight: bold;
  border-radius: 10px;
  border: none;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

/* Botones con colores diferentes */
.incidences {
  background: #0c540d;
}

.incidences:hover {
  background: #084d14;
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.3);
}

.attendance {
  background: #2980b9;
}

.attendance:hover {
  background: #1c5980;
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.3);
}
</style>
