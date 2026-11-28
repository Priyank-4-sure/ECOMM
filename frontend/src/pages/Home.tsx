import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '@components/Layout'
import { ArrowRight, ShoppingCart } from 'lucide-react'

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
        description: '64MP Triple Camera, 67W SuperVOOC charging, sleek design, and vibrant AMOLED display.',
      },
      {
        id: 2,
        name: 'Realme 12 Pro+ 5G',
        price: 29999,
        image: '/products/realme.png',
        description: 'Periscope Portrait Camera, Snapdragon 7s Gen 2, luxury watch design.',
      },
      {
        id: 3,
        name: 'OnePlus Nord CE 4 Lite',
        price: 19999,
        image: '/products/oneplus.png',
        description: '50MP Sony LYT-600 Camera, 80W SUPERVOOC charge, 5110mAh Battery.',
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
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className="block bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden flex flex-col"
            >
              <div className="w-full h-48 bg-gray-100 dark:bg-gray-800 relative overflow-hidden image-container-no-scroll">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover bg-white dark:bg-gray-900 transition-transform duration-300 hover:scale-105"
                  style={{ overflow: 'hidden' }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/products/logo.png'
                  }}
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-semibold text-lg mb-2 line-clamp-2 hover:text-primary-600 transition-colors">{product.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 flex-1">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary-600">₹{product.price.toLocaleString()}</span>
                  <button
                    className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    title="Add to cart"
                  >
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
            </Link>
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
