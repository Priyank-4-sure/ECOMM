import { create } from 'zustand'
import type { Product } from '../types/index'

interface CartStore {
  items: Map<number, { product: Product; quantity: number }>
  addItem: (product: Product, quantity: number) => void
  removeItem: (productId: number) => void
  updateQuantity: (productId: number, quantity: number) => void
  clearCart: () => void
  getTotal: () => number
  getItemCount: () => number
}

export const useCart = create<CartStore>((set, get) => ({
  items: new Map(),

  addItem: (product, quantity) =>
    set((state) => {
      const newItems = new Map(state.items)
      const existing = newItems.get(product.id)
      if (existing) {
        existing.quantity += quantity
      } else {
        newItems.set(product.id, { product, quantity })
      }
      return { items: newItems }
    }),

  removeItem: (productId) =>
    set((state) => {
      const newItems = new Map(state.items)
      newItems.delete(productId)
      return { items: newItems }
    }),

  updateQuantity: (productId, quantity) =>
    set((state) => {
      const newItems = new Map(state.items)
      const item = newItems.get(productId)
      if (item) {
        if (quantity <= 0) {
          newItems.delete(productId)
        } else {
          item.quantity = quantity
        }
      }
      return { items: newItems }
    }),

  clearCart: () => set({ items: new Map() }),

  getTotal: () => {
    const { items } = get()
    let total = 0
    items.forEach((item) => {
      total += item.product.price * item.quantity
    })
    return total
  },

  getItemCount: () => {
    const { items } = get()
    let count = 0
    items.forEach((item) => {
      count += item.quantity
    })
    return count
  },
}))
