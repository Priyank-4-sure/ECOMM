import { useSearchParams, Link } from 'react-router-dom'
import Layout from '@components/Layout'
import { CheckCircle } from 'lucide-react'

export default function OrderSuccess() {
  const [searchParams] = useSearchParams()
  const orderId = searchParams.get('order_id')

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center py-12">
        <div className="w-full max-w-md">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8 text-center">
            <div className="mb-6 flex justify-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <CheckCircle size={40} className="text-green-600 dark:text-green-400" />
              </div>
            </div>

            <h1 className="text-3xl font-bold mb-4">Order Placed Successfully!</h1>

            <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-200 mb-2">Order ID</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">#{orderId}</p>
            </div>

            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Thank you for your purchase! We'll send you a confirmation email shortly with tracking information.
            </p>

            <div className="space-y-3">
              <Link
                to="/products"
                className="block w-full px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
              >
                Continue Shopping
              </Link>
              <Link
                to="/"
                className="block w-full px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Go Home
              </Link>
            </div>

            <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm text-gray-600 dark:text-gray-400">
              <p className="font-semibold mb-2">What's Next?</p>
              <ul className="text-left space-y-1">
                <li>✓ Order confirmation email sent</li>
                <li>✓ Estimated delivery: 5-7 business days</li>
                <li>✓ You can track your order anytime</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
