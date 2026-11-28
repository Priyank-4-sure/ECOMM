import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Layout from '@components/Layout'
import { orderService } from '@services/orders'
import { useAuth } from '@hooks/useAuth'
import type { OrderResponse } from '../types/index'
import { Package, Clock, CheckCircle, XCircle, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react'

const statusConfig: Record<string, { color: string; icon: React.ReactNode; label: string }> = {
  Pending: { color: 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30', icon: <Clock size={14} />, label: 'Pending' },
  Paid: { color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30', icon: <CheckCircle size={14} />, label: 'Paid' },
  Shipped: { color: 'text-indigo-600 bg-indigo-100 dark:bg-indigo-900/30', icon: <Package size={14} />, label: 'Shipped' },
  Delivered: { color: 'text-green-600 bg-green-100 dark:bg-green-900/30', icon: <CheckCircle size={14} />, label: 'Delivered' },
  Cancelled: { color: 'text-red-600 bg-red-100 dark:bg-red-900/30', icon: <XCircle size={14} />, label: 'Cancelled' },
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function getStatusColor(status: string) {
  const config = statusConfig[status]
  return config ? config.color : 'text-gray-600 bg-gray-100 dark:bg-gray-800'
}

function getStatusIcon(status: string) {
  const config = statusConfig[status]
  return config ? config.icon : <AlertCircle size={14} />
}

function getStatusLabel(status: string) {
  const config = statusConfig[status]
  return config ? config.label : status
}

export default function Orders() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [orders, setOrders] = useState<OrderResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [expandedOrder, setExpandedOrder] = useState<number | null>(null)

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }

    const loadOrders = async () => {
      try {
        setLoading(true)
        const data = await orderService.getOrders()
        setOrders(data)
      } catch (err) {
        setError('Failed to load orders')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    loadOrders()
  }, [isAuthenticated, navigate])

  const toggleExpand = (orderId: number) => {
    setExpandedOrder(prev => (prev === orderId ? null : orderId))
  }

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">My Orders</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track and view your order history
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
      ) : orders.length === 0 ? (
        <div className="text-center py-20">
          <Package className="mx-auto text-gray-400 dark:text-gray-600 mb-4" size={64} />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No orders yet</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Start shopping to see your orders here</p>
          <Link
            to="/products"
            className="inline-block px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => {
            const isExpanded = expandedOrder === order.id
            const statusColor = getStatusColor(order.status)
            const statusIcon = getStatusIcon(order.status)
            const statusLabel = getStatusLabel(order.status)

            return (
              <div
                key={order.id}
                className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden border border-gray-200 dark:border-gray-700"
              >
                {/* Order Header - Mobile Friendly */}
                <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="text-sm text-gray-500 dark:text-gray-400">Order #</span>
                      <span className="font-mono font-semibold text-lg text-gray-900 dark:text-white">
                        {order.id.toString().padStart(6, '0')}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColor} flex items-center gap-1`}
                      >
                        {statusIcon}
                        {statusLabel}
                      </span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-gray-500 dark:text-gray-400 w-full sm:w-auto">
                      <span className="flex items-center gap-1">
                        <Clock size={12} className="text-gray-400" />
                        {formatDate(order.order_date)}
                      </span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        ₹{order.total_price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Order Items - Collapsible */}
                <div className="p-4">
                  <button
                    onClick={() => toggleExpand(order.id)}
                    className="w-full flex items-center justify-between py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-lg transition-colors"
                  >
                    <span className="font-medium text-gray-900 dark:text-white flex items-center gap-2">
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                    </span>
                    {isExpanded ? (
                      <ChevronUp size={20} className="text-gray-500" />
                    ) : (
                      <ChevronDown size={20} className="text-gray-500" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="mt-4 space-y-3 border-t border-gray-200 dark:border-gray-700 pt-4">
                      {order.items.map(item => (
                        <div
                          key={item.id}
                          className="flex flex-col sm:flex-row items-center sm:items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg image-container-no-scroll"
                        >
                          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden flex-shrink-0 image-container-no-scroll">
                            <img
                              src={item.product?.image || '/products/logo.png'}
                              alt={item.product?.name || 'Product'}
                              className="w-full h-full object-cover bg-white dark:bg-gray-900"
                              style={{ overflow: 'hidden' }}
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = '/products/logo.png'
                              }}
                            />
                          </div>
                          <div className="flex-1 min-w-0 w-full sm:w-auto">
                            <h4 className="font-medium text-gray-900 dark:text-white truncate">
                              {item.product?.name || 'Unknown Product'}
                            </h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              Qty: {item.quantity} × ₹{item.price.toLocaleString()}
                            </p>
                          </div>
                          <span className="font-semibold text-gray-900 dark:text-white whitespace-nowrap">
                            ₹{(item.price * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      ))}

                      <div className="flex justify-end pt-2 border-t border-gray-200 dark:border-gray-700">
                        <span className="text-lg font-bold text-gray-900 dark:text-white">
                          Total: ₹{order.total_price.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Shipping Info */}
                <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Shipping to:</span>
                      <p className="font-medium text-gray-900 dark:text-white mt-1">{order.shipping_address}</p>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Phone:</span>
                      <p className="font-medium text-gray-900 dark:text-white mt-1">{order.phone}</p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </Layout>
  )
}