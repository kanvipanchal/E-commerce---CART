import React from 'react'
import { Link } from 'react-router-dom'

const Header = ({ cart = []}) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        <div className="text-2xl font-bold text-indigo-600">
          ShopVibe
        </div>

        <nav className="hidden md:flex space-x-8 text-gray-600 font-medium">
          <Link to="/" className="hover:text-indigo-600 transition">
            Home
          </Link>
        </nav>

        <div className="flex items-center space-x-4 relative">
          <Link to="/cart" className="p-2 hover:bg-gray-100 rounded-full relative">
            
            {/* Cart Icon */}
            <svg xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>

            {/* Cart Count Badge */}
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header
