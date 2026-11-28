import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@hooks/useAuth'
import { useCart } from '@hooks/useCart'
import { ShoppingCart, LogOut, Menu, X, Heart, Package, Settings } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const { isAuthenticated, user, logout } = useAuth()
  const { getItemCount } = useCart()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const cartCount = getItemCount()

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/')
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-primary-600 dark:text-primary-400">
            ECOMM
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link to="/products" className="flex items-center gap-2 hover:text-primary-600 transition-colors">
              <span className="hidden lg:inline">Products</span>
            </Link>
            <Link to="/cart" className="relative flex items-center gap-2 hover:text-primary-600 transition-colors">
              <ShoppingCart size={20} />
              <span className="hidden lg:inline">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            {isAuthenticated && (
              <>
                <Link to="/wishlist" className="flex items-center gap-2 hover:text-primary-600 transition-colors">
                  <Heart size={20} />
                  <span className="hidden lg:inline">Wishlist</span>
                </Link>
                <Link to="/orders" className="flex items-center gap-2 hover:text-primary-600 transition-colors">
                  <Package size={20} />
                  <span className="hidden lg:inline">My Orders</span>
                </Link>
                {user?.is_admin && (
                  <Link to="/admin/products" className="flex items-center gap-2 hover:text-primary-600 transition-colors">
                    <Settings size={20} />
                    <span className="hidden lg:inline">Admin</span>
                  </Link>
                )}
              </>
            )}
          </nav>

          {/* Tablet Navigation (md only) - icons only */}
          <nav className="hidden md:block lg:hidden flex items-center gap-4">
            <Link to="/products" className="p-2 hover:text-primary-600 transition-colors" aria-label="Products">
              <span className="sr-only">Products</span>
            </Link>
            <Link to="/cart" className="relative p-2 hover:text-primary-600 transition-colors" aria-label="Cart">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            {isAuthenticated && (
              <>
                <Link to="/wishlist" className="p-2 hover:text-primary-600 transition-colors" aria-label="Wishlist">
                  <Heart size={22} />
                </Link>
                <Link to="/orders" className="p-2 hover:text-primary-600 transition-colors" aria-label="My Orders">
                  <Package size={22} />
                </Link>
                {user?.is_admin && (
                  <Link to="/admin/products" className="p-2 hover:text-primary-600 transition-colors" aria-label="Admin Panel">
                    <Settings size={22} />
                  </Link>
                )}
              </>
            )}
          </nav>

          {/* Auth Section */}
          <div className="hidden lg:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {user?.full_name}
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-600 hover:text-red-700 transition-colors"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-primary-600 hover:text-primary-700 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-3">
            <Link to="/products" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              Products
            </Link>
            <Link to="/cart" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <ShoppingCart size={20} />
              Cart {cartCount > 0 && `(${cartCount})`}
            </Link>
            {isAuthenticated && (
              <>
                <Link to="/wishlist" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <Heart size={20} />
                  Wishlist
                </Link>
                <Link to="/orders" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                  <Package size={20} />
                  My Orders
                </Link>
                {user?.is_admin && (
                  <Link to="/admin/products" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <Settings size={20} />
                    Admin Panel
                  </Link>
                )}
              </>
            )}
            {isAuthenticated ? (
              <>
                <span className="block text-sm text-gray-600 dark:text-gray-400">
                  {user?.full_name}
                </span>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left text-red-600 hover:text-red-700 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="block hover:text-primary-600 transition-colors">
                  Login
                </Link>
                <Link to="/signup" className="block hover:text-primary-600 transition-colors">
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  )
}
