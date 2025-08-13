'use client'

import React, { useState } from 'react'
import Image from 'next/image'

interface Agent {
  name: string
  desc: string
  bg: string
  image: string
  tags: string[]
  details: string
}

const agents: Agent[] = [
  {
    name: '@VoiceHunter',
    desc: 'Understanding Customers',
    bg: '#EDEBFD',
    image: '/eye/pinkkk-eye.webp',
    tags: [
      'Analyze feedback trends',
      'Synthesize interview notes',
      'Triage and tag feedback',
    ],
    details: 'Reflecting their big-picture thinking and leadership focus.',
  },
  {
    name: '@Pathfinder',
    desc: 'Shaping the Product',
    bg: '#D6F5FC',
    image: '/eye/blue-eye.webp',
    tags: ['Define product vision', 'Set roadmap priorities', 'Coordinate teams'],
    details: 'Guiding product direction with a clear vision.',
  },
  {
    name: '@LoopCloser',
    desc: 'Closing the Loop',
    bg: '#FFF3D9',
    image: '/eye/yellow-eye.webp',
    tags: ['Close feedback loops', 'Drive improvements', 'Measure impact'],
    details: 'Ensuring customer feedback leads to action.',
  },
]

const ProductAgent: React.FC = () => {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null)

  return (
    <section className="flex flex-col items-center text-center space-y-10 px-4 py-16 m-5">
      <h2 className="text-3xl md:text-xl font-semibold leading-tight max-w-3xl">
        Meet your product agents – built to bring the voice–of–customer into every release.
      </h2>

      {/* Cards container */}
      <div
        className="
          flex 
          overflow-x-auto md:overflow-visible 
          snap-x snap-mandatory
          gap-8 w-full max-w-5xl
          md:grid md:grid-cols-3 md:gap-8 md:auto-cols-fr
          scroll-container
        "
      >
        {agents.map((agent) => (
          <div
            key={agent.name}
            onClick={() => setSelectedAgent(agent)}
            className="
              cursor-pointer 
              group 
              relative 
              flex-shrink-0 snap-start
              flex flex-col items-center rounded-xl p-4 pt-20 text-center shadow-md 
              w-[260px] md:w-auto min-h-[130px]
            "
            style={{ backgroundColor: agent.bg }}
          >
            {/* Eye Image */}
            <div
              className="
                absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2
                transform transition-transform duration-300 ease-in-out
                group-hover:-translate-y-6 group-hover:scale-110 group-hover:-rotate-3
              "
            >
              <Image
                src={agent.image}
                alt={agent.name}
                width={150}
                height={150}
                className="rounded-full"
              />
            </div>

            <p className="text-xs text-gray-700 mb-1">{agent.desc}</p>
            <p className="text-sm font-semibold text-black">{agent.name}</p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedAgent && (
        <div
          onClick={() => setSelectedAgent(null)}
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-6 z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="rounded-xl p-8 max-w-md w-full text-center relative"
            style={{ backgroundColor: selectedAgent.bg }}
          >
            <button
              onClick={() => setSelectedAgent(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl font-bold"
              aria-label="Close"
            >
              &times;
            </button>

            <Image
              src={selectedAgent.image}
              alt={selectedAgent.name}
              width={150}
              height={150}
              className="mx-auto rounded-full"
            />
            <p className="mt-4 text-sm text-gray-600">{selectedAgent.desc}</p>
            <p className="text-xl font-bold text-black">{selectedAgent.name}</p>

            <div className="flex justify-center gap-3 mt-4 flex-wrap">
              {selectedAgent.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-purple-200 rounded-full px-4 py-1 text-xs"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="mt-6 text-gray-700 text-sm">{selectedAgent.details}</p>
          </div>
        </div>
      )}

      <div className="">
        <form className="mt-6 flex justify-center gap-4" action="">
          <input
            type="text"
            placeholder="Explore product agents"
            className="rounded-md border border-gray-300 px-2 py-1 text-xs sm:px-4 sm:py-2 sm:text-sm text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            className="rounded-md bg-black px-3 py-1 text-xs sm:px-5 sm:py-2 sm:text-base text-white hover:bg-gray-800 transition"
          >
            Book a demo
          </button>

        </form>
      </div>
    </section>
  )
}

export default ProductAgent
