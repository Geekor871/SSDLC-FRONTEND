import axios from 'axios'

const API_URL = 'http://localhost:8000/api/attendance'

// Función para obtener el token, ya sea del argumento o del localStorage
const getToken = (token) => token || localStorage.getItem('token') || ''

export const checkIn = async (token) => {
  return await axios.post(
    `${API_URL}/check-in`,
    {},
    {
      headers: { Authorization: `Bearer ${getToken(token)}` },
    },
  )
}

export const checkOut = async (id, token) => {
  return await axios.put(
    `${API_URL}/check-out/${id}`,
    {},
    {
      headers: { Authorization: `Bearer ${getToken(token)}` },
    },
  )
}

export const getMyAttendances = async (token) => {
  return await axios.get(`${API_URL}/my`, {
    headers: { Authorization: `Bearer ${getToken(token)}` },
  })
}
