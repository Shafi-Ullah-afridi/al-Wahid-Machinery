import React from 'react'

const Footer = () => {
  return (
    <div className='mt-20'>
      <div className='md:mx-10 px-6 py-16'>

        {/* Main Footer */}
        <div className='flex flex-col md:grid grid-cols-[3fr_1fr_1fr] gap-14 text-sm'>

          {/* Left Section */}
          <div>
            <h2 className='text-3xl font-extrabold text-black drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)] mb-5 select-none'>
              UMS
            </h2>

            <p className='w-full md:w-2/3 text-gray-600 leading-6'>
              UMS (Al Wahid Machinery Store) provides high-quality mechanical tools,
              machinery, and spare parts trusted by workshops and industries.
              We focus on durability, reliability, and customer satisfaction.
            </p>
          </div>

          {/* Center Section */}
          <div>
            <p className='text-lg font-semibold mb-5 text-gray-800'>COMPANY</p>
            <ul className='flex flex-col gap-3 text-gray-600'>
              <li className='hover:text-black cursor-pointer transition'>Home</li>
              <li className='hover:text-black cursor-pointer transition'>About Us</li>
              <li className='hover:text-black cursor-pointer transition'>Portfolio</li>
              <li className='hover:text-black cursor-pointer transition'>Contact Us</li>
            </ul>
          </div>

          {/* Right Section */}
          <div>
            <p className='text-lg font-semibold mb-5 text-gray-800'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-3 text-gray-600'>
              <li>alwahidmachinery@gmail.com</li>
              <li>+92 345 5410255</li>
              <li>+92 345 7933693</li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <hr className='my-5 border-green-300' />

        {/* Copyright */}
        <p className='text-center text-sm text-gray-500'>
          © {new Date().getFullYear()} UMS — All Rights Reserved.
        </p>

      </div>
    </div>
  )
}

export default Footer
