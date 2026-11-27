import Layout from '@components/Layout'
import { Link } from 'react-router-dom'
import { AlertCircle } from 'lucide-react'

export default function NotFound() {
  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center py-12">
        <div className="w-full max-w-md text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center">
              <AlertCircle size={48} className="text-red-600 dark:text-red-400" />
            </div>
          </div>

          <h1 className="text-5xl font-bold mb-4">404</h1>
          <p className="text-2xl font-semibold mb-4">Page Not Found</p>

          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Sorry, the page you're looking for doesn't exist.
          </p>

          <div className="space-y-3">
            <Link
              to="/"
              className="block w-full px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              Go Home
            </Link>
            <Link
              to="/products"
              className="block w-full px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              View Products
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  )
}
