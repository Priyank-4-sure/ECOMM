import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Products from './Products'
import * as productService from '../services/products'

// Mock the product service
vi.mock('../services/products', () => ({
  productService: {
    getProducts: vi.fn(),
  },
  cartService: {
    addToCart: vi.fn(),
  },
}))

// Mock useCart hook
vi.mock('../hooks/useCart', () => ({
  useCart: () => ({
    addItem: vi.fn(),
  }),
}))

// Mock Layout component
vi.mock('../components/Layout', () => ({
  default: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="layout">{children}</div>
  ),
}))

const renderProducts = () => {
  return render(
    <BrowserRouter>
      <Products />
    </BrowserRouter>
  )
}

describe('Products page', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('shows loading state initially', () => {
    const mockGetProducts = vi.mocked(productService.productService.getProducts)
    mockGetProducts.mockImplementation(() => new Promise(() => {})) // Never resolves

    renderProducts()

    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('shows error message when API fails with actionable instruction', async () => {
    const mockGetProducts = vi.mocked(productService.productService.getProducts)
    mockGetProducts.mockRejectedValue(new Error('Network Error'))

    renderProducts()

    await waitFor(() => {
      expect(screen.getByText('Failed to load products')).toBeInTheDocument()
    })

    // Check for actionable error message
    expect(screen.getByText(/backend API server must be running/i)).toBeInTheDocument()
    expect(screen.getByText('python backend/run.py')).toBeInTheDocument()
  })

  it('displays products when API succeeds', async () => {
    const mockProducts = [
      { id: 1, name: 'Test Product', price: 1000, description: 'Test', image: '/products/test.png', prod_id: 'TEST-001' },
    ]
    const mockGetProducts = vi.mocked(productService.productService.getProducts)
    mockGetProducts.mockResolvedValue(mockProducts)

    renderProducts()

    await waitFor(() => {
      expect(screen.getByText('Test Product')).toBeInTheDocument()
    })

    expect(screen.getByText('₹1,000')).toBeInTheDocument()
  })

  it('shows empty state when no products returned', async () => {
    const mockGetProducts = vi.mocked(productService.productService.getProducts)
    mockGetProducts.mockResolvedValue([])

    renderProducts()

    await waitFor(() => {
      expect(screen.getByText('No products found')).toBeInTheDocument()
    })
  })
})