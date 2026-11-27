import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '@components/Layout'
import { productService, cartService } from '@services/products'
import { useCart } from '@hooks/useCart'
import type { Product } from '../types/index'
import { ShoppingCart, AlertCircle, Eye } from 'lucide-react'

export default function Products() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { addItem } = useCart()

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true)
        const data = await productService.getProducts()
        setProducts(data)
      } catch (err) {
        setError('Failed to load products')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  const handleAddToCart = async (product: Product) => {
    try {
      addItem(product, 1)
      await cartService.addToCart(product.id)
      // Show success toast
      const event = new CustomEvent('toast', {
        detail: { message: `${product.name} added to cart!`, type: 'success' }
      })
      window.dispatchEvent(event)
    } catch (err) {
      console.error('Failed to add to cart:', err)
      const event = new CustomEvent('toast', {
        detail: { message: 'Failed to add to cart', type: 'error' }
      })
      window.dispatchEvent(event)
    }
  }

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Our Products</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Browse our collection of premium products
        </p>
      </div>

      {error && (
        <div className="mb-8 p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg flex flex-col sm:flex-row items-center gap-3 text-red-700 dark:text-red-300">
          <AlertCircle size={20} className="flex-shrink-0" />
          <div className="flex-1">
            <p className="font-medium">{error}</p>
            <p className="text-sm mt-1 opacity-80">
              The backend API server must be running on port 8000. Start it in a separate terminal:
            </p>
            <code className="block mt-2 px-3 py-1.5 bg-red-100 dark:bg-red-900 rounded text-xs font-mono">
              python backend/run.py
            </code>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map(product => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col"
            >
              <div className="w-full h-48 bg-gray-100 dark:bg-gray-800 relative overflow-hidden">
                <Link to={`/products/${product.id}`} className="block w-full h-full overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover bg-white dark:bg-gray-900 transition-transform duration-300 hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/products/logo.png'
                    }}
                  />
                </Link>
                <div className="absolute top-2 right-2 z-10">
                  <Link
                    to={`/products/${product.id}`}
                    className="p-1.5 bg-white/90 dark:bg-gray-900/90 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors shadow-md"
                    aria-label="View details"
                  >
                    <Eye size={16} className="text-gray-700 dark:text-gray-300" />
                  </Link>
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <Link to={`/products/${product.id}`}>
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2 hover:text-primary-600 transition-colors">{product.name}</h3>
                </Link>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 flex-1">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary-600">₹{product.price.toLocaleString()}</span>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/products/${product.id}`}
                      className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                      title="View details"
                    >
                      <Eye size={20} />
                    </Link>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                      title="Add to cart"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && products.length === 0 && (
        <div className="text-center py-20">
          <p className="text-xl text-gray-600 dark:text-gray-400">No products found</p>
        </div>
      )}
    </Layout>
  )
}
