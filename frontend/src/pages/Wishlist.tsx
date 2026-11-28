import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '@components/Layout'
import { productService, cartService } from '@services/products'
import { useCart } from '@hooks/useCart'
import type { Product } from '../types/index'
import { ShoppingCart, Heart, Heart as HeartFilled, Trash2, ArrowLeft, AlertCircle } from 'lucide-react'

export default function Wishlist() {
  const { addItem } = useCart()
  const [wishlist, setWishlist] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load wishlist from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('wishlist')
      if (stored) {
        const parsed = JSON.parse(stored)
        // Fetch full product details for each wishlisted item
        Promise.all(parsed.map((id: number) => productService.getProduct(id)))
          .then(products => {
            setWishlist(products.filter((p): p is Product => p !== null))
            setLoading(false)
          })
          .catch(() => {
            setError('Failed to load wishlist')
            setLoading(false)
          })
      } else {
        setWishlist([])
        setLoading(false)
      }
    } catch {
      setWishlist([])
      setLoading(false)
    }
  }, [])

  const removeFromWishlist = (productId: number) => {
    setWishlist(prev => prev.filter(p => p.id !== productId))
    const updated = wishlist.filter(p => p.id !== productId)
    localStorage.setItem('wishlist', JSON.stringify(updated.map(p => p.id)))

    const event = new CustomEvent('toast', {
      detail: { message: 'Removed from wishlist', type: 'success' },
    })
    window.dispatchEvent(event)
  }

  const handleAddToCart = async (product: Product) => {
    try {
      addItem(product, 1)
      await cartService.addToCart(product.id)
      const event = new CustomEvent('toast', {
        detail: { message: `${product.name} added to cart!`, type: 'success' },
      })
      window.dispatchEvent(event)
    } catch (err) {
      console.error('Failed to add to cart:', err)
      const event = new CustomEvent('toast', {
        detail: { message: 'Failed to add to cart', type: 'error' },
      })
      window.dispatchEvent(event)
    }
  }

  const formatPrice = (price: number) => `₹${price.toLocaleString('en-IN')}`

  return (
    <Layout>
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <Link
            to="/products"
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Back to products"
          >
            <ArrowLeft size={24} />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Wishlist</h1>
            <p className="text-gray-600 dark:text-gray-400">
              {wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved for later
            </p>
          </div>
        </div>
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
      ) : wishlist.length === 0 ? (
        <div className="text-center py-20">
          <Heart className="mx-auto text-gray-400 dark:text-gray-600 mb-4" size={64} />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Your wishlist is empty</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
            Save products you love for later. They'll be here when you're ready to buy.
          </p>
          <Link
            to="/products"
            className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map(product => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col border border-gray-100 dark:border-gray-800"
            >
              <div className="relative image-container-no-scroll">
                <Link to={`/products/${product.id}`} className="block">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover bg-white dark:bg-gray-900 transition-transform duration-300 hover:scale-105"
                    style={{ overflow: 'hidden' }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/products/logo.png'
                    }}
                  />
                </Link>
                <button
                  onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    removeFromWishlist(product.id)
                  }}
                  className="absolute top-2 right-2 p-1.5 bg-white/90 dark:bg-gray-900/90 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors shadow-md"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 size={16} className="text-red-500" />
                </button>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <Link to={`/products/${product.id}`}>
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2 hover:text-primary-600 transition-colors">{product.name}</h3>
                </Link>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 flex-1">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary-600">{formatPrice(product.price)}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                      title="Add to cart"
                    >
                      <ShoppingCart size={20} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        removeFromWishlist(product.id)
                      }}
                      className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                      title="Remove from wishlist"
                    >
                      <HeartFilled size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  )
}