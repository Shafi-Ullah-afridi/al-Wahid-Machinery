import React from 'react'
import { portfolio } from '../assets/assets'

const Portfolio = () => {
  return (
    <div className="py-16 px-4 sm:px-6 md:px-16">
      <h2 className="text-3xl font-semibold text-center mb-8 text-gray-800">
        Our Portfolio
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {portfolio.map((image, index) => (
          <div
            key={index}
            className="
              overflow-hidden rounded-lg border border-green-300
              transform transition duration-500 hover:scale-105
              shadow-[0_10px_25px_rgba(34,197,94,0.3)]
            "
          >
            <img
              src={image.image}
              alt={`Portfolio ${index + 1}`}
              className="w-full h-64 object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Portfolio
