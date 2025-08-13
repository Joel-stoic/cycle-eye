'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDownIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

export default function Navbar() {
  const [productOpen, setProductOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-center px-4 md:px-8 py-3 md:mt-2 bg-white shadow-sm">
      <div className="w-full max-w-3xl flex items-center justify-between rounded-2xl bg-white px-6 py-3 border shadow-md">
        {/* Left: Logo */}
        <Link href="/" className="text-xl font-bold flex items-center gap-1">
          <span className="text-black text-2xl">◯</span>
          <span>Cycle</span>
        </Link>

        {/* Hamburger button for mobile */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <XMarkIcon className="w-6 h-6" />
          ) : (
            <Bars3Icon className="w-6 h-6" />
          )}
        </button>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-gray-700">
          {/* Product dropdown */}
          <div
            className="relative group"
            onMouseEnter={() => setProductOpen(true)}
            onMouseLeave={() => setProductOpen(false)}
          >
            <button className="flex items-center gap-1">
              Product <ChevronDownIcon className="w-4 h-4" />
            </button>
            {productOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white border rounded-md shadow-lg p-3 z-50">
                <Link href="#" className="block py-1 text-gray-700 hover:text-black">Overview</Link>
                <Link href="#" className="block py-1 text-gray-700 hover:text-black">Agents</Link>
                <Link href="#" className="block py-1 text-gray-700 hover:text-black">Feedback Loop</Link>
              </div>
            )}
          </div>

          {/* Static links */}
          <Link href="#" className="hover:text-black">Changelog</Link>
          <Link href="#" className="hover:text-black">Customers</Link>

          {/* Resources dropdown */}
          <div
            className="relative group"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button className="flex items-center gap-1">
              Resources <ChevronDownIcon className="w-4 h-4" />
            </button>
            {resourcesOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 bg-white border rounded-md shadow-lg p-3 z-50">
                <Link href="#" className="block py-1 text-gray-700 hover:text-black">Docs</Link>
                <Link href="#" className="block py-1 text-gray-700 hover:text-black">Blog</Link>
                <Link href="#" className="block py-1 text-gray-700 hover:text-black">Support</Link>
              </div>
            )}
          </div>
        </div>

        {/* Desktop Right: Login and Button */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="#" className="text-gray-600 hover:text-black">Log in</Link>
          <Link
            href="#"
            className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition"
          >
            Book a demo
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden w-full max-w-3xl bg-white border-t shadow-md px-6 py-4 space-y-4">
          {/* Product dropdown (click to toggle) */}
          <div>
            <button
              onClick={() => setProductOpen(!productOpen)}
              className="flex items-center justify-between w-full text-left text-gray-700 font-medium"
            >
              Product
              <ChevronDownIcon
                className={`w-5 h-5 transition-transform duration-200 ${
                  productOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {productOpen && (
              <div className="mt-2 pl-4 space-y-1">
                <Link href="#" className="block py-1 text-gray-700 hover:text-black">Overview</Link>
                <Link href="#" className="block py-1 text-gray-700 hover:text-black">Agents</Link>
                <Link href="#" className="block py-1 text-gray-700 hover:text-black">Feedback Loop</Link>
              </div>
            )}
          </div>

          {/* Static links */}
          <Link href="#" className="block text-gray-700 hover:text-black">Changelog</Link>
          <Link href="#" className="block text-gray-700 hover:text-black">Customers</Link>

          {/* Resources dropdown (click to toggle) */}
          <div>
            <button
              onClick={() => setResourcesOpen(!resourcesOpen)}
              className="flex items-center justify-between w-full text-left text-gray-700 font-medium"
            >
              Resources
              <ChevronDownIcon
                className={`w-5 h-5 transition-transform duration-200 ${
                  resourcesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {resourcesOpen && (
              <div className="mt-2 pl-4 space-y-1">
                <Link href="#" className="block py-1 text-gray-700 hover:text-black">Docs</Link>
                <Link href="#" className="block py-1 text-gray-700 hover:text-black">Blog</Link>
                <Link href="#" className="block py-1 text-gray-700 hover:text-black">Support</Link>
              </div>
            )}
          </div>

          {/* Right: Login and Book a demo */}
          <div className="flex flex-col gap-2 mt-4">
            <Link href="#" className="text-gray-600 hover:text-black text-center">Log in</Link>
            <Link
              href="#"
              className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition text-center"
            >
              Book a demo
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
