'use client'

import { motion, useAnimation, useInView } from 'framer-motion'
import { useEffect, useRef } from 'react'
import Image from 'next/image'

const Description = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const controls = useAnimation()

  useEffect(() => {
    if (isInView) {
      controls.start('visible')
    }
  }, [isInView, controls])

  const lines = [
    {
      text: (
        <>
          You don’t need{' '}
          <span className="relative inline-block">
            <span className="line-through text-pink-500">more feedback</span>.
          </span>
        </>
      ),
      delay: 0.1,
    },
    {
      text: (
        <>
          You need a feedback loop.
          {/* Rotating circle image on scroll */}
          <motion.span
            initial={{ rotate: 0 }}
            animate={controls}
            variants={{
              visible: {
                rotate: 360,
                transition: { delay: 0.3, duration: 1, ease: 'linear' },
              },
              hidden: { rotate: 0 },
            }}
            className="inline-block ml-2"
          >
            <Image
              src="/eye/circle.png"
              alt="loop"
              width={30}
              height={30}
            />
          </motion.span>
        </>
      ),
      delay: 0.3,
    },
    {
      text: (
        <>
          Because without the loop, feedback is{' '}
          <span className="relative inline-block">
            <span className="bg-pink-200 text-black px-1">noise</span>.
          </span>
        </>
      ),
      delay: 0.5,
    },
    {
      text: (
        <>
          With it, it becomes alignment, clarity, and trust.
          
        </>
      ),
      delay: 0.7,
    },
  ]

  return (
    <section className="py-20 flex justify-center items-center">
      <div ref={ref} className="space-y-4 text-center max-w-3xl px-4">
        {lines.map((line, index) => (
          <motion.p
            key={index}
            initial="hidden"
            animate={controls}
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { delay: line.delay, duration: 0.6 },
              },
            }}
            className="text-xl md:text-2xl font-semibold leading-snug text-black"
          >
            {line.text}
          </motion.p>
        ))}
      </div>
    </section>
  )
}

export default Description
