import { ReactNode } from 'react'
import Header from '@components/Header'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Sri Siddhi Vinayak</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Premium products and services for your needs.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li><a href="/products" className="hover:text-primary-600">Products</a></li>
                <li><a href="/cart" className="hover:text-primary-600">Cart</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-600 dark:text-gray-400">
                Email: support@srisiddhi.com<br />
                Phone: +91 XXXXXXXXXX
              </p>
            </div>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-8 text-center text-gray-600 dark:text-gray-400">
            <p>&copy; 2024 Sri Siddhi Vinayak Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
