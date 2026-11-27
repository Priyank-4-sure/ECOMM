import api from './api'
import type { Product, CartItemResponse } from '../types/index'

export const productService = {
  async getProducts() {
    const response = await api.get<Product[]>('/api/products/')
    return Array.isArray(response.data) ? response.data : []
  },

  async getProduct(id: number) {
    const response = await api.get<Product>(`/api/products/${id}`)
    return response.data
  },
}

export const cartService = {
  async getCart() {
    const response = await api.get<CartItemResponse[]>('/api/cart/')
    return Array.isArray(response.data) ? response.data : []
  },

  async addToCart(productId: number) {
    const formData = new FormData()
    formData.append('product_id', String(productId))
    const response = await api.post(`/api/cart/${productId}`, formData)
    return response.data
  },

  async removeFromCart(productId: number) {
    const response = await api.delete(`/api/cart/${productId}`)
    return response.data
  },

  async updateCartItem(productId: number, quantity: number) {
    const formData = new FormData()
    formData.append('quantity', String(quantity))
    const response = await api.put(`/api/cart/${productId}`, formData)
    return response.data
  },

  async checkout(address: string, phone: string) {
    const formData = new FormData()
    formData.append('address', address)
    formData.append('phone', phone)
    const response = await api.post('/api/orders/', formData)
    return response.data
  },
}
