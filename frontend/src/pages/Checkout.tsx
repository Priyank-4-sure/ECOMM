import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '@components/Layout'
import { useAuth } from '@hooks/useAuth'
import { useCart } from '@hooks/useCart'
import { cartService } from '@services/products'
import { AlertCircle } from 'lucide-react'

export default function Checkout() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { items, getTotal, clearCart } = useCart()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    phone: user?.phone || '',
    address: '',
  })

  const total = getTotal()
  const itemCount = Array.from(items.values()).reduce((sum, item) => sum + item.quantity, 0)

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      if (!formData.address.trim()) {
        setError('Please enter a delivery address')
        setLoading(false)
        return
      }

      const response = await cartService.checkout(formData.address, formData.phone)

      if (response.data?.order_id) {
        clearCart()
        navigate(`/order-success?order_id=${response.data.order_id}`)
      } else {
        setError('Failed to create order. Please try again.')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Checkout</h1>
      </div>

      {items.size === 0 ? (
        <div className="text-center py-20 bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Your cart is empty. Please add items before checking out.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-3 text-red-700 dark:text-red-300">
                  <AlertCircle size={20} />
                  <span>{error}</span>
                </div>
              )}

              {/* Shipping Information */}
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-6">Delivery Information</h2>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      disabled
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-400 cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label htmlFor="address" className="block text-sm font-medium mb-2">
                      Delivery Address *
                    </label>
                    <textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Enter your complete delivery address"
                      required
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg dark:bg-gray-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      Include street, city, state, and postal code
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Items Preview */}
              <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold mb-6">Order Items</h2>
                <div className="space-y-3">
                  {Array.from(items.values()).map(({ product, quantity }) => (
                    <div key={product.id} className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-800 last:border-b-0">
                      <div>
                        <p className="font-semibold">{product.name}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Qty: {quantity}</p>
                      </div>
                      <p className="font-semibold">₹{(product.price * quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? 'Processing...' : 'Place Order'}
              </button>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 sticky top-20">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-gray-200 dark:border-gray-800">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Items</span>
                  <span className="font-semibold">{itemCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                  <span className="font-semibold">₹{total.toLocaleString()}</span>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-primary-600">₹{total.toLocaleString()}</span>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  ✓ Secure checkout<br />
                  ✓ Fast delivery<br />
                  ✓ 100% satisfaction guaranteed
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  )
}
