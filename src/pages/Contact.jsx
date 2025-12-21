import React from 'react'


const Contact = () => {
  return (
    <div className="py-16 px-4 sm:px-6 md:px-16">
      
      {/* Title */}
      <div className="text-center text-3xl font-semibold text-gray-700 mb-12">
        CONTACT <span className="text-gray-900 font-bold">Us</span>
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row justify-center items-start gap-10 md:gap-16">
        
        {/* Google Map */}
        <div className="w-full md:w-1/2 h-72 md:h-96 rounded-lg overflow-hidden shadow-lg border-2 border-green-300 shadow-[0_8px_20px_rgba(34,197,94,0.3)]">
          <iframe
            title="Store Location"
            src="https://www.google.com/maps?q=1%20City-Sadar%20Road,%20Raja%20Bazar,%20Rawalpindi,%2046000&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col justify-center items-start w-full md:w-1/2 gap-6 text-gray-700">
          <p className="font-semibold text-xl">Our Shop</p>

          <p className="leading-relaxed">
            Near Fawara Chowk,<br />
            Anwar Market, Shop No #1<br />
            City Saddar Road, Rawalpindi
          </p>

          <p>
            <span className="font-medium">Email:</span> alwahidmachinery@gmail.com
          </p>

          <p>
            <span className="font-medium">Phone / WhatsApp:</span><br />
            +92 345 5410255<br />
            +92 345 7933693
          </p>

          <button className="mt-4 border border-green-300 px-6 py-2 rounded-full font-medium
          hover:bg-green-300 hover:text-white transition-all duration-500">
            Contact on WhatsApp
          </button>
        </div>

      </div>
      
    </div>
  )
}

export default Contact
