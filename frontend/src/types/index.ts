export interface User {
  phone: string
  full_name: string
  is_admin?: boolean
  created_at?: string
}

export interface Product {
  id: number
  name: string
  price: number
  description: string
  image: string
  prod_id: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface CartItemResponse {
  product: Product
  quantity: number
}

export interface Order {
  id: number
  user_phone: string
  total_price: number
  status: 'Pending' | 'Paid' | 'Shipped' | 'Delivered'
  created_at: string
  items: OrderItem[]
}

export interface OrderResponse {
  id: number
  user_phone: string
  total_price: number
  status: 'Pending' | 'Paid' | 'Shipped' | 'Delivered' | 'Cancelled'
  order_date: string
  shipping_address: string
  phone: string
  items: OrderItemResponse[]
}

export interface OrderItemResponse {
  id: number
  order_id: number
  product_id: number
  quantity: number
  price: number
  product?: Product
}

export interface OrderItem {
  id: number
  order_id: number
  product_id: number
  quantity: number
  price: number
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

export interface ApiResponse<T = unknown> {
  data?: T
  error?: string
  message?: string
}
