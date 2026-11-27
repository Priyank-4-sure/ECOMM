import api from './api'
import type { OrderResponse } from '../types/index'

export const orderService = {
  async getOrders() {
    const response = await api.get<OrderResponse[]>('/api/orders/')
    return Array.isArray(response.data) ? response.data : []
  },

  async getOrder(id: number) {
    const response = await api.get<OrderResponse>(`/api/orders/${id}`)
    return response.data
  },
}