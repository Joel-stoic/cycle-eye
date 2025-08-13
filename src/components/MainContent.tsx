// 'use client'

// import { useState } from 'react'

// const tabs = [
//   'Ask Cycle',
//   'Feedback',
//   'Requests',
//   'Releases',
//   'Customers',
//   'Product areas',
// ]

// export default function MainContent() {
//   const [activeTab, setActiveTab] = useState('Ask Cycle')

//   return (
//     <div className="relative h-screen w-screen overflow-hidden">
//       {/* Background Image */}
//       <img
//         src="/video/background-2.png"
//         alt="Background"
//         className="absolute inset-0 w-full h-full object-cover z-0"
//       />

//       {/* Main Content Card */}
//       <div className="relative z-10 flex items-center justify-center h-full w-full">
//         <div className="bg-white shadow-xl rounded-xl p-8 max-w-6xl w-full mx-4">
//           <h1 className="text-2xl font-semibold text-gray-800 mb-4">
//             Tab: {activeTab}
//           </h1>
//           <p className="text-gray-600">
//             This is your main content area. Add quotes, lists, or anything else here.
//           </p>
//         </div>
//       </div>
//     </div>
//   )
// }
