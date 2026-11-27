import axios from 'axios'

// Use Vite proxy in dev (empty baseURL), direct backend URL in production via VITE_API_URL
const API_BASE = import.meta.env.VITE_API_URL || ''

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
})

// Request interceptor to include auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api
