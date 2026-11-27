import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '@components/Layout'
import { ArrowRight, Star, Eye } from 'lucide-react'

export default function Home() {
  const [featured, setFeatured] = useState<any[]>([])

  useEffect(() => {
    // Mock featured products - using local images from Vite public folder
    setFeatured([
      {
        id: 1,
        name: 'Oppo F25 Pro 5G',
        price: 23999,
        image: '/products/oppo.png',
        rating: 4.5,
      },
      {
        id: 2,
        name: 'Realme 12 Pro+ 5G',
        price: 29999,
        image: '/products/realme.png',
        rating: 4.7,
      },
      {
        id: 3,
        name: 'OnePlus Nord CE 4 Lite',
        price: 19999,
        image: '/products/oneplus.png',
        rating: 4.3,
      },
    ])
  }, [])

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-950 dark:to-primary-900 rounded-lg mb-16">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">
            Welcome to Sri Siddhi Vinayak Services
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Discover premium products and services at unbeatable prices
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Shop Now
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map(product => (
            <div key={product.id} className="bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-gray-100 dark:border-gray-800">
              <div className="relative">
                <Link to={`/products/${product.id}`} className="block">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-contain p-4 bg-gray-50 dark:bg-gray-800"
                    style={{ maxWidth: '100%', maxHeight: '100%' }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/products/logo.png'
                    }}
                  />
                </Link>
                <div className="absolute top-2 right-2">
                  <Link
                    to={`/products/${product.id}`}
                    className="p-1.5 bg-white/90 dark:bg-gray-900/90 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors shadow-md"
                    aria-label="View details"
                  >
                    <Eye size={16} className="text-gray-700 dark:text-gray-300" />
                  </Link>
                </div>
              </div>
              <div className="p-4">
                <Link to={`/products/${product.id}`}>
                  <h3 className="font-semibold text-lg mb-2 line-clamp-2 hover:text-primary-600 transition-colors">{product.name}</h3>
                </Link>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                    />
                  ))}
                  <span className="text-sm text-gray-600 dark:text-gray-400">({product.rating})</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary-600">₹{product.price}</span>
                  <Link
                    to={`/products/${product.id}`}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 dark:bg-primary-700 text-white rounded-lg text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="mb-8 text-lg opacity-90">
          Browse our complete collection of premium products
        </p>
        <Link
          to="/products"
          className="inline-block px-8 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
        >
          Explore Products
        </Link>
      </section>
    </Layout>
  )
}
