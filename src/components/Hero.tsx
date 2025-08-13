'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative w-full pt-28 sm:pt-40 lg:pt-20 pb-16 flex flex-col justify-center items-center text-center px-6 bg-white gap-4">
      {/* Large screens: scattered eyes with heading in center */}
      <div className="hidden lg:flex relative w-full max-w-6xl h-[360px] justify-center items-center">
        {/* Text in center */}
        <div className="z-10 text-center gap-4 flex flex-col">
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Together we ship <span className="text-gray-800">alone</span>
          </motion.h1>
          <p className="mt-4 text-gray-500 max-w-xl text-sm sm:text-base mx-auto">
            Organize your feedback. Understand your customers. Close the loop.
          </p>
        </div>

        {/* Eye videos - placed around */}
        <video
          src="/video/blue-cap.webm"
          className="absolute left-10 top-4 w-40"
          autoPlay
          muted
          loop
          playsInline
        />
        <video
          src="/eye/orange-cap.webm"
          className="absolute left-20 bottom-10 w-28"
          autoPlay
          muted
          loop
          playsInline
        />
        <video
          src="/eye/pink-eye.webm"
          className="absolute right-20 bottom-8 w-32"
          autoPlay
          muted
          loop
          playsInline
        />
        <video
          src="/eye/green-eye.webm"
          className="absolute right-10 top-6 w-28"
          autoPlay
          muted
          loop
          playsInline
        />
      </div>



      {/* Small & tablet: grouped image + video overlay with title below */}
      <div className="relative w-full max-w-lg mx-auto lg:hidden flex flex-col items-center gap-6">
        <div className="relative w-full">
          <img
            src="/eye/right.webp"
            alt="Orange hat eyes"
            className="w-full object-contain"
          />
          <video
            src="/eye/first-eye.webm"
            autoPlay
            muted
            loop
            playsInline
            className="absolute top-1/2 left-1/2 w-80 sm:w-96 object-contain -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          />
        </div>
        <motion.h1
          className="text-3xl sm:text-5xl font-bold text-black text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Together we ship <span className="text-gray-800">alone</span>
        </motion.h1>
        <p className="text-gray-500 max-w-xl text-sm sm:text-base text-center">
          Organize your feedback. Understand your customers. Close the loop.
        </p>
      </div>

      {/* CTA Buttons */}
      <div className="flex gap-4  flex-wrap justify-center">
        <button className="px-4 py-2 border border-black text-black rounded-lg">
          Watch video
        </button>
        <button className="px-4 py-2 bg-black text-white rounded-lg">
          Book a demo
        </button>
      </div>

      {/* Logo Grid */}
      <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-6 opacity-70 max-w-4xl w-full">
        {[
          { logo: '/brex-logo.svg' },
          { logo: '/alan-logo.svg' },
          { logo: '/quonto-logo.svg' },
          { logo: '/customer-io-logo.svg' },
          { logo: '/gorgiars-logo.svg' },
          { logo: '/an-logo.svg' },
          { logo: '/alma.svg' },
          { logo: '/shortcut.svg' },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-center">
            <img
              src={item.logo}
              alt={`Logo ${i}`}
              className="h-5 sm:h-6 object-contain grayscale opacity-80"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
