import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import Layout from '@components/Layout'
import { productService, cartService } from '@services/products'
import { useCart } from '@hooks/useCart'
import type { Product } from '../types/index'
import { ShoppingCart, Star, Truck, Shield, RotateCcw, ArrowLeft, Heart, Share2, Heart as HeartFilled } from 'lucide-react'

// Mock specifications based on product names
const productSpecs: Record<string, { label: string; value: string }[]> = {
  'Oppo F25 Pro 5G': [
    { label: 'Display', value: '6.7" AMOLED, 120Hz, 2412x1080' },
    { label: 'Processor', value: 'MediaTek Dimensity 7050' },
    { label: 'RAM', value: '8GB LPDDR4X' },
    { label: 'Storage', value: '256GB UFS 3.1' },
    { label: 'Rear Camera', value: '64MP OIS + 8MP Ultra-wide + 2MP Macro' },
    { label: 'Front Camera', value: '32MP Sony IMX615' },
    { label: 'Battery', value: '5000mAh, 67W SuperVOOC' },
    { label: 'OS', value: 'ColorOS 14 (Android 14)' },
    { label: 'Connectivity', value: '5G, Wi-Fi 6, Bluetooth 5.3, NFC' },
    { label: 'Weight', value: '177g' },
  ],
  'Realme 12 Pro+ 5G': [
    { label: 'Display', value: '6.7" AMOLED, 120Hz, 2412x1080' },
    { label: 'Processor', value: 'Snapdragon 7s Gen 2' },
    { label: 'RAM', value: '8GB / 12GB LPDDR4X' },
    { label: 'Storage', value: '256GB UFS 3.1' },
    { label: 'Rear Camera', value: '50MP OIS (IMX890) + 64MP Periscope 3x + 8MP Ultra-wide' },
    { label: 'Front Camera', value: '32MP' },
    { label: 'Battery', value: '5000mAh, 67W SuperVOOC' },
    { label: 'OS', value: 'Realme UI 5.0 (Android 14)' },
    { label: 'Connectivity', value: '5G, Wi-Fi 6, Bluetooth 5.2, IR Blaster' },
    { label: 'Weight', value: '190g' },
  ],
  'OnePlus Nord CE 4 Lite': [
    { label: 'Display', value: '6.67" AMOLED, 120Hz, 2400x1080' },
    { label: 'Processor', value: 'Snapdragon 695 5G' },
    { label: 'RAM', value: '8GB LPDDR4X' },
    { label: 'Storage', value: '128GB / 256GB UFS 2.2' },
    { label: 'Rear Camera', value: '50MP Sony LYT-600 OIS + 2MP Depth' },
    { label: 'Front Camera', value: '16MP' },
    { label: 'Battery', value: '5110mAh, 80W SUPERVOOC' },
    { label: 'OS', value: 'OxygenOS 14 (Android 14)' },
    { label: 'Connectivity', value: '5G, Wi-Fi 5, Bluetooth 5.1' },
    { label: 'Weight', value: '191g' },
  ],
  'Nothing Phone (2a)': [
    { label: 'Display', value: '6.7" AMOLED, 120Hz, 2412x1080' },
    { label: 'Processor', value: 'MediaTek Dimensity 7200 Pro' },
    { label: 'RAM', value: '8GB / 12GB LPDDR4X' },
    { label: 'Storage', value: '128GB / 256GB UFS 2.2' },
    { label: 'Rear Camera', value: '50MP OIS (IMX890) + 50MP Ultra-wide' },
    { label: 'Front Camera', value: '32MP' },
    { label: 'Battery', value: '5000mAh, 45W Fast Charging' },
    { label: 'OS', value: 'Nothing OS 2.5 (Android 14)' },
    { label: 'Connectivity', value: '5G, Wi-Fi 6, Bluetooth 5.3, Glyph Interface' },
    { label: 'Weight', value: '190g' },
  ],
  'Redmi 13C 5G': [
    { label: 'Display', value: '6.74" LCD, 90Hz, 1600x720' },
    { label: 'Processor', value: 'MediaTek Dimensity 6100+' },
    { label: 'RAM', value: '4GB / 6GB / 8GB LPDDR4X' },
    { label: 'Storage', value: '128GB / 256GB eMMC 5.1' },
    { label: 'Rear Camera', value: '50MP AI Dual Camera' },
    { label: 'Front Camera', value: '5MP' },
    { label: 'Battery', value: '5000mAh, 18W Fast Charging' },
    { label: 'OS', value: 'MIUI 14 (Android 13)' },
    { label: 'Connectivity', value: '5G, Wi-Fi 5, Bluetooth 5.3, IR Blaster' },
    { label: 'Weight', value: '192g' },
  ],
  'Vivo T3 5G': [
    { label: 'Display', value: '6.67" AMOLED, 120Hz, 2400x1080' },
    { label: 'Processor', value: 'MediaTek Dimensity 7200' },
    { label: 'RAM', value: '8GB LPDDR4X' },
    { label: 'Storage', value: '128GB / 256GB UFS 2.2' },
    { label: 'Rear Camera', value: '50MP Sony IMX882 OIS + 2MP Bokeh' },
    { label: 'Front Camera', value: '16MP' },
    { label: 'Battery', value: '5000mAh, 44W FlashCharge' },
    { label: 'OS', value: 'Funtouch OS 14 (Android 14)' },
    { label: 'Connectivity', value: '5G, Wi-Fi 6, Bluetooth 5.3' },
    { label: 'Weight', value: '185.5g' },
  ],
}

// Mock reviews
const mockReviews: Record<string, { id: number; user: string; rating: number; title: string; comment: string; date: string }[]> = {
  'Oppo F25 Pro 5G': [
    { id: 1, user: 'Rahul S.', rating: 5, title: 'Excellent camera and battery', comment: 'The 64MP OIS camera takes stunning photos even in low light. Battery easily lasts a full day with heavy use. 67W charging is incredibly fast.', date: '2024-01-15' },
    { id: 2, user: 'Priya M.', rating: 4, title: 'Great value for money', comment: 'Love the AMOLED display and sleek design. Only downside is no headphone jack, but that\'s standard now. ColorOS is smooth.', date: '2024-01-10' },
    { id: 3, user: 'Amit K.', rating: 5, title: 'Best phone under 25k', comment: 'Been using for 2 months, zero issues. Performance is snappy, games run smoothly. Highly recommended!', date: '2024-01-05' },
  ],
  'Realme 12 Pro+ 5G': [
    { id: 1, user: 'Sneha R.', rating: 5, title: 'Periscope camera is amazing', comment: 'The 3x optical zoom periscope camera is a game changer at this price. Portrait shots look professional.', date: '2024-01-18' },
    { id: 2, user: 'Vikram P.', rating: 4, title: 'Premium feel', comment: 'The luxury watch design is unique. Display is vibrant. Snapdragon 7s Gen 2 handles everything I throw at it.', date: '2024-01-12' },
  ],
  'OnePlus Nord CE 4 Lite': [
    { id: 1, user: 'Karan J.', rating: 4, title: 'Great battery life', comment: '5110mAh battery with 80W charging is the highlight. Phone charges in 20 mins. OxygenOS is clean and bloat-free.', date: '2024-01-20' },
    { id: 2, user: 'Anjali D.', rating: 3, title: 'Decent mid-ranger', comment: 'Good for daily use but camera struggles in low light. 120Hz AMOLED is nice. Missing ultrawide camera.', date: '2024-01-08' },
  ],
  'Nothing Phone (2a)': [
    { id: 1, user: 'Rohit T.', rating: 5, title: 'Unique design, clean software', comment: 'Glyph interface is actually useful. Nothing OS is the cleanest Android experience. Camera is surprisingly good.', date: '2024-01-22' },
    { id: 3, user: 'Meera S.', rating: 4, title: 'Standout design', comment: 'Love the transparent back and glyph lights. Performance is smooth. Good value for the price.', date: '2024-01-14' },
  ],
  'Redmi 13C 5G': [
    { id: 1, user: 'Deepak L.', rating: 3, title: 'Budget friendly 5G', comment: 'Good for basic use and 5G connectivity. Screen is just LCD. Camera is average. Battery lasts long.', date: '2024-01-03' },
  ],
  'Vivo T3 5G': [
    { id: 1, user: 'Sunita P.', rating: 4, title: 'Great camera with OIS', comment: 'Sony IMX882 sensor with OIS makes a huge difference in video stability. 44W charging is decent.', date: '2024-01-16' },
    { id: 2, user: 'Arjun M.', rating: 4, title: 'Solid performer', comment: 'Dimensity 7200 is powerful. AMOLED display looks great. Funtouch OS has improved a lot.', date: '2024-01-09' },
  ],
}

function formatPrice(price: number) {
  return `₹${price.toLocaleString('en-IN')}`
}

function getAverageRating(reviews: typeof mockReviews[string]): number {
  if (!reviews || reviews.length === 0) return 0
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0)
  return Math.round((sum / reviews.length) * 10) / 10
}

function getRatingCount(reviews: typeof mockReviews[string]): number {
  return reviews?.length || 0
}

function RatingStars({ rating, size = 20, showValue = false, className = '' }: { rating: number; size?: number; showValue?: boolean; className?: string }) {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.5
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={size}
          className={
            i < fullStars
              ? 'fill-yellow-400 text-yellow-400'
              : i === fullStars && hasHalfStar
              ? 'fill-yellow-400 text-yellow-400' // Could use a half-star icon
              : 'text-gray-300 dark:text-gray-600'
          }
        />
      ))}
      {showValue && <span className="text-sm font-medium text-gray-700 dark:text-gray-300 ml-1">{rating}</span>}
    </div>
  )
}

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'reviews'>('overview')
  const [isWishlisted, setIsWishlisted] = useState(false)

  // Initialize wishlist from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('wishlist')
    if (stored && product) {
      const wishlist = JSON.parse(stored)
      setIsWishlisted(wishlist.includes(product.id))
    }
  }, [product])

  useEffect(() => {
    if (!id) {
      navigate('/products')
      return
    }

    const loadProduct = async () => {
      try {
        setLoading(true)
        const data = await productService.getProduct(parseInt(id))
        setProduct(data)
      } catch (err) {
        setError('Failed to load product')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
  }, [id, navigate])

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    )
  }

  if (error || !product) {
    return (
      <Layout>
        <div className="text-center py-20">
          <p className="text-xl text-red-600 mb-4">{error || 'Product not found'}</p>
          <Link to="/products" className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors inline-block">
            Back to Products
          </Link>
        </div>
      </Layout>
    )
  }

  const specs = productSpecs[product.name] || []
  const reviews = mockReviews[product.name] || []
  const avgRating = getAverageRating(reviews)
  const reviewCount = getRatingCount(reviews)

  const handleAddToCart = async () => {
    try {
      addItem(product, quantity)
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

  const handleToggleWishlist = () => {
    setIsWishlisted(prev => {
      const newValue = !prev
      // Persist to localStorage
      const stored = localStorage.getItem('wishlist')
      const wishlist: number[] = stored ? JSON.parse(stored) : []
      if (newValue) {
        if (!wishlist.includes(product.id)) {
          wishlist.push(product.id)
        }
      } else {
        const index = wishlist.indexOf(product.id)
        if (index > -1) {
          wishlist.splice(index, 1)
        }
      }
      localStorage.setItem('wishlist', JSON.stringify(wishlist))
      return newValue
    })
    const event = new CustomEvent('toast', {
      detail: {
        message: isWishlisted ? 'Removed from wishlist' : 'Added to wishlist',
        type: 'success'
      },
    })
    window.dispatchEvent(event)
  }

  return (
    <Layout>
      <div className="mb-6">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to Products
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Product Image Gallery */}
        <div className="space-y-4">
          <div className="bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden aspect-[4/3] sm:aspect-square relative image-container-no-scroll">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover bg-white dark:bg-gray-900"
              style={{ overflow: 'hidden' }}
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/products/logo.png'
              }}
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <span className="text-sm text-primary-600 dark:text-primary-400 font-medium">
              {product.prod_id}
            </span>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-1 mb-2">
              {product.name}
            </h1>
            <div className="flex items-center gap-3 mb-2">
              <RatingStars rating={avgRating} size={24} showValue />
              <span className="text-sm text-gray-500 dark:text-gray-400">
                ({reviewCount} review{reviewCount !== 1 ? 's' : ''})
              </span>
            </div>
          </div>

          <div className="text-4xl font-bold text-primary-600 dark:text-primary-400">
            {formatPrice(product.price)}
          </div>

          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            {product.description}
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <div className="flex items-center gap-3">
              <Truck className="text-primary-600" size={24} />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Free Delivery</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">On all orders</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="text-primary-600" size={24} />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Secure Payment</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">100% secure</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <RotateCcw className="text-primary-600" size={24} />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">7-Day Return</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Easy returns</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Heart className="text-primary-600" size={24} />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">Warranty</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">1 year manufacturer</p>
              </div>
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Quantity:</label>
            <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                disabled={quantity <= 1}
              >
                −
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-16 text-center border-x border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none"
                min="1"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              <ShoppingCart size={20} />
              Add to Cart
            </button>
            <button
              onClick={handleToggleWishlist}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-colors font-medium ${
                isWishlisted
                  ? 'bg-red-500 text-white border-2 border-red-500 hover:bg-red-600'
                  : 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20'
              }`}
            >
              {isWishlisted ? <HeartFilled size={20} /> : <Heart size={20} />}
              {isWishlisted ? 'Wishlisted' : 'Wishlist'}
            </button>
          </div>

          {/* Share */}
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700">
            <span>Share:</span>
            <button className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors" aria-label="Share">
              <Share2 size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-t border-gray-200 dark:border-gray-700">
        <div className="flex gap-8 mb-0">
          {(['overview', 'specs', 'reviews'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="py-8 prose dark:prose-invert max-w-none">
            <h3 className="text-xl font-bold mb-4">About this product</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              {product.description}
            </p>
            <h4 className="font-semibold mb-3">Key Highlights</h4>
            <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
              {specs.slice(0, 5).map((spec, i) => (
                <li key={i}><strong>{spec.label}:</strong> {spec.value}</li>
              ))}
            </ul>
            <p className="mt-6 text-gray-600 dark:text-gray-400">
              This product comes with a 1-year manufacturer warranty. Free delivery available across India.
              7-day return policy applies for eligible products.
            </p>
          </div>
        )}

        {/* Specifications Tab */}
        {activeTab === 'specs' && (
          <div className="py-8">
            {specs.length > 0 ? (
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {specs.map((spec, i) => (
                  <div key={i} className="py-4 px-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <span className="font-medium text-gray-900 dark:text-white sm:col-span-1">
                      {spec.label}
                    </span>
                    <span className="text-gray-600 dark:text-gray-400 sm:col-span-2">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500 dark:text-gray-400 py-12">
                Specifications not available for this product.
              </p>
            )}
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="py-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8 pb-6 border-b border-gray-200 dark:border-gray-700">
              <div>
                <h3 className="text-xl font-bold">Customer Reviews</h3>
                <div className="flex items-center gap-4 mt-2">
                  <div className="text-4xl font-bold text-gray-900 dark:text-white">{avgRating || '—'}</div>
                  <div>
                    <RatingStars rating={avgRating} size={24} showValue />
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      Based on {reviewCount} review{reviewCount !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
              </div>
              <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                Write a Review
              </button>
            </div>

            {reviews.length > 0 ? (
              <div className="space-y-6">
                {reviews.map(review => (
                  <div key={review.id} className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-900 dark:text-white">{review.user}</span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {new Date(review.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                          </span>
                        </div>
                        <RatingStars rating={review.rating} size={16} className="mt-1" />
                      </div>
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{review.title}</h4>
                    <p className="text-gray-600 dark:text-gray-400">{review.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Star className="mx-auto text-gray-300 dark:text-gray-600 mb-4" size={48} />
                <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No reviews yet</h4>
                <p className="text-gray-500 dark:text-gray-400 mb-6">Be the first to review this product!</p>
                <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                  Write a Review
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  )
}