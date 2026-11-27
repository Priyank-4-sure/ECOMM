import api from './api'
import type { User } from '../types/index'
import axios from 'axios'

export const authService = {
  async login(phone: string, password: string) {
    const formData = new FormData()
    formData.append('phone', phone)
    formData.append('password', password)

    try {
      const response = await api.post<{ access_token: string }>('/api/auth/login', formData)
      if (response.data.access_token) {
        localStorage.setItem('access_token', response.data.access_token)
      }
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.data?.detail) {
        const detail = error.response.data.detail
        const message = typeof detail === 'string' ? detail : (Array.isArray(detail) ? detail.map((d: any) => d.msg).join(', ') : JSON.stringify(detail))
        throw new Error(message)
      }
      throw error
    }
  },

  async signup(phone: string, fullName: string, password: string, confirmPassword: string) {
    const formData = new FormData()
    formData.append('phone', phone)
    formData.append('full_name', fullName)
    formData.append('password', password)
    formData.append('confirm_password', confirmPassword)

    try {
      const response = await api.post<{ access_token: string }>('/api/auth/signup', formData)
      if (response.data.access_token) {
        localStorage.setItem('access_token', response.data.access_token)
      }
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.data?.detail) {
        const detail = error.response.data.detail
        const message = typeof detail === 'string' ? detail : (Array.isArray(detail) ? detail.map((d: any) => d.msg).join(', ') : JSON.stringify(detail))
        throw new Error(message)
      }
      throw error
    }
  },

  async logout() {
    localStorage.removeItem('access_token')
    return api.get('/api/auth/logout')
  },

  async getCurrentUser() {
    try {
      const response = await api.get<User>('/api/auth/me')
      return response.data
    } catch {
      localStorage.removeItem('access_token')
      throw new Error('Failed to fetch current user')
    }
  },
}
