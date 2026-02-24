import React from 'react'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
  const navigate = useNavigate();
  return (
    <div className="relative border-2 border-green-300 shadow-[0_8px_20px_rgba(34,197,94,0.3)]  h-[45vh] sm:h-[50vh] md:h-[60vh] m-4 sm:m-6 md:m-8 rounded-xl overflow-hidden bg-[url('/hero.jpg')] bg-center bg-cover" >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div
        className=" absolute z-10 flex flex-col gap-3 sm:gap-4 max-w-[70%] sm:max-w-[60%] md:max-w-[45%] bottom-[8%] sm:bottom-[10%] md:bottom-[15%] left-[5vw] sm:left-[6vw] text-white " >
        <h2 className="font-semibold leading-tight text-[20px] sm:text-[25px] md:text-[35px] lg:text-[40px]">
          Umar Mechanical Tools & Spare Parts ...
        </h2>

        <p className=" text-sm sm:text-base text-white/9 line-clamp-3">
          High-quality mechanical tools and spare parts built for durability, precision,
          and long-term performance.
        </p>

        <div className="flex flex-row sm:flex-row gap-2 mt-2">
          <button onClick={() => navigate('/shop')} className="
  px-3 py-1 sm:px-6 sm:py-3 
  bg-black text-white rounded-full font-medium transition 
  border border-green-300 
  hover:shadow-[0_10px_25px_rgba(34,197,94,0.3)]
"
          >
            Buy Now
          </button>

          <button onClick={() => navigate('/contact')} className="
  px-3 py-1 sm:px-6 sm:py-3 
  bg-transparent text-white rounded-full font-medium transition 
  border border-green-300 
  hover:bg-black
  hover:shadow-[0_10px_25px_rgba(34,197,94,0.3)]
"
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>

  )
}

export default Hero