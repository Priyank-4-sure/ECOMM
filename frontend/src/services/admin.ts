import api from './api'
import type { Product } from '../types/index'

export const adminService = {
  async getProducts(page = 0, limit = 50) {
    const response = await api.get<Product[]>(`/api/admin/products/?skip=${page * limit}&limit=${limit}`)
    return Array.isArray(response.data) ? response.data : []
  },

  async getProduct(id: number) {
    const response = await api.get<Product>(`/api/admin/products/${id}`)
    return response.data
  },

  async createProduct(data: {
    name: string
    price: number
    description: string
    image: string
    prod_id: string
  }) {
    const formData = new FormData()
    formData.append('name', data.name)
    formData.append('price', String(data.price))
    formData.append('description', data.description)
    formData.append('image', data.image)
    formData.append('prod_id', data.prod_id)
    const response = await api.post('/api/admin/products/', formData)
    return response.data
  },

  async updateProduct(
    id: number,
    data: Partial<{
      name: string
      price: number
      description: string
      image: string
      prod_id: string
    }>
  ) {
    const formData = new FormData()
    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, String(value))
      }
    })
    const response = await api.put(`/api/admin/products/${id}`, formData)
    return response.data
  },

  async deleteProduct(id: number) {
    const response = await api.delete(`/api/admin/products/${id}`)
    return response.data
  },
}