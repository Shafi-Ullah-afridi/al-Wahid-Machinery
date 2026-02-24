import React from 'react';
import { servicesData } from '../assets/assets';
import { useNavigate } from 'react-router-dom';

const Services = () => {
  const navigate = useNavigate();

  const handleClick = (category) => {
    navigate(`/shop/${category}`);
    window.scrollTo(0, 0);
  };

  return (
    <div className="flex flex-col items-center gap-4 py-16 text-gray-800" id="services">
      <h1 className="text-3xl font-medium">Our Services</h1>
      <p className="sm:w-1/3 text-center text-sm">
        Explore our wide range of mechanical services and get your vehicle serviced with ease.
      </p>

      <div className="flex gap-4 pt-5 w-full overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide justify-start md:justify-center">
        {servicesData.map((item, index) => (
          <div
            key={index}
            onClick={() => handleClick(item.catagory)} // use handleClick here
            className="
              flex flex-col items-center justify-center text-xs cursor-pointer flex-shrink-0
              border border-green-300 rounded-full
              w-32 h-32 sm:w-40 sm:h-40
              hover:-translate-y-2
              shadow-[0_8px_20px_rgba(34,197,94,0.3)]
              transition-all duration-500"
          >
            <img
              className="w-12 sm:w-16 mb-1"
              src={item.image}
              alt={item.catagory} // fixed typo from 'catagory'
            />
            <p className="text-gray-700 text-center leading-tight px-2 line-clamp-2">
              {item.catagory} {/* fixed typo */}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
