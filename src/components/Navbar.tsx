'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronDownIcon } from '@heroicons/react/20/solid'

export default function Navbar() {
  const [productOpen, setProductOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)

  return (
     <nav className="fixed top-0 left-0 w-full z-50 flex justify-center px-4 md:px-8 py-3 md:mt-2 bg-white shadow-sm">
      <div className="w-full max-w-3xl flex items-center justify-between rounded-2xl bg-white px-6 py-3 border shadow-md">
        {/* Left: Logo */}
        <Link href="/" className="text-xl font-bold flex items-center gap-1">
          <span className="text-black text-2xl">◯</span>
          <span>Cycle</span>
        </Link>

        {/* Center: Nav links */}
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

        {/* Right: Login and Button */}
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
    </nav>
  )
}
