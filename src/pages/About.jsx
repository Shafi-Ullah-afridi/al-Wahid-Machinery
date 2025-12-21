import React from 'react'
import { assets } from '../assets/assets'


const About = () => {
  return (
    <div>
      {/* Heading */}
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p>ABOUT <span className='text-gray-700 font-medium'>US</span></p>
      </div>

      {/* About Content */}
      <div className='my-10 flex flex-col md:flex-row gap-12'>
        <img   className="
    w-full md:max-w-[360px]
    rounded-lg
    border-2 border-green-300
    shadow-[0_8px_20px_rgba(34,197,94,0.3)]
    transition-transform duration-500 hover:scale-105
  " src={assets.man} alt="mechanical_man" />

        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
          <p>
            Welcome to <b>Al Wahid Machinery</b>, your trusted destination for premium mechanical tools,
            industrial equipment, and spare parts. We understand the importance of quality, durability,
            and precision when it comes to mechanical work.
          </p>

          <p>
            At Al Wahid Machinery, we are committed to delivering reliable products that meet the needs
            of workshops, technicians, and industries. We continuously upgrade our inventory to ensure
            the latest tools and machinery are available at competitive prices.
          </p>

          <b className='text-gray-800'>Our Vision</b>

          <p>
            Our vision is to become a leading supplier of mechanical tools and machinery by providing
            high-quality products, excellent customer service, and long-lasting solutions that help
            our customers work efficiently and confidently.
          </p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className='text-xl my-4'>
        <p>Why <span className='text-gray-700 font-semibold'>Choose Us</span></p>
      </div>

      <div className='flex flex-col md:flex-row mb-20 gap-1'>

        <div className="border border-green-300 rounded px-10 md:px-16 py-8 sm:py-16
  flex flex-col gap-5 text-[15px] text-gray-600 cursor-pointer
  shadow-[0_8px_20px_rgba(34,197,94,0.25)]
  hover:bg-slate-900 hover:text-white
  hover:shadow-[0_12px_30px_rgba(0,0,0,0.6)]
  transition-all duration-300">
          <b>Quality Products:</b>
          <p>We provide durable and reliable mechanical tools and spare parts you can trust.</p>
        </div>

        <div className="border border-green-300 rounded px-10 md:px-16 py-8 sm:py-16
  flex flex-col gap-5 text-[15px] text-gray-600 cursor-pointer
  shadow-[0_8px_20px_rgba(34,197,94,0.25)]
  hover:bg-slate-900 hover:text-white
  hover:shadow-[0_12px_30px_rgba(0,0,0,0.6)]
  transition-all duration-300">
          <b>Expert Support:</b>
          <p>Our experienced team helps you choose the right tools for your mechanical needs.</p>
        </div>

        <div className="border border-green-300 rounded px-10 md:px-16 py-8 sm:py-16
  flex flex-col gap-5 text-[15px] text-gray-600 cursor-pointer
  shadow-[0_8px_20px_rgba(34,197,94,0.25)]
  hover:bg-slate-900 hover:text-white
  hover:shadow-[0_12px_30px_rgba(0,0,0,0.6)]
  transition-all duration-300">
          <b>Trusted Service:</b>
          <p>We build long-term relationships by offering honest pricing and dependable service.</p>
        </div>

      </div>
     
    </div>
  )
}

export default About
