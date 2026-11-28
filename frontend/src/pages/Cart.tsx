import Layout from '@components/Layout'
import { useCart } from '@hooks/useCart'
import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, Eye } from 'lucide-react'

export default function Cart() {
  const { items, removeItem, updateQuantity, getTotal, getItemCount } = useCart()
  const total = getTotal()

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Shopping Cart</h1>
      </div>

      {items.size === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
            Your cart is empty
          </p>
          <Link
            to="/products"
            className="inline-block px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {Array.from(items.values()).map(({ product, quantity }) => (
              <div
                key={product.id}
                className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-4 flex flex-col md:flex-row gap-4 image-container-no-scroll"
              >
                <div className="relative w-20 h-20 md:w-24 md:h-24 bg-gray-100 dark:bg-gray-800 overflow-hidden flex-shrink-0 image-container-no-scroll">
                  <Link to={`/products/${product.id}`} className="block w-full h-full overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover bg-white dark:bg-gray-900 transition-transform duration-300 hover:scale-105"
                      style={{ overflow: 'hidden' }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/products/logo.png'
                      }}
                    />
                  </Link>
                  <div className="absolute top-1 right-1">
                    <Link
                      to={`/products/${product.id}`}
                      className="p-1 bg-white/90 dark:bg-gray-900/90 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors shadow-md"
                      aria-label="View details"
                    >
                      <Eye size={12} className="text-gray-700 dark:text-gray-300" />
                    </Link>
                  </div>
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-base md:text-lg">{product.name}</h3>
                    <p className="text-primary-600 font-semibold text-sm md:text-base">₹{product.price.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                      >
                        <Minus size={18} />
                      </button>
                      <span className="w-8 text-center font-semibold">{quantity}</span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(product.id)}
                      className="ml-auto p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-950 rounded"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
                <div className="text-right md:hidden mt-2">
                  <span className="text-lg font-bold">
                    ₹{(product.price * quantity).toLocaleString()}
                  </span>
                </div>
                <div className="hidden md:block text-right md:flex md:flex-col md:justify-between md:w-24 md:ml-4">
                  <span className="text-lg font-bold">
                    ₹{(product.price * quantity).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 sticky top-20">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6 pb-6 border-b border-gray-200 dark:border-gray-800">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                  <span className="font-semibold">₹{total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Items</span>
                  <span className="font-semibold">{getItemCount()}</span>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex justify-between text-xl font-bold mb-6">
                  <span>Total</span>
                  <span className="text-primary-600">₹{total.toLocaleString()}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full block text-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
              >
                Proceed to Checkout
              </Link>

              <Link
                to="/products"
                className="w-full block text-center mt-3 px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </Layout>
  )
}
