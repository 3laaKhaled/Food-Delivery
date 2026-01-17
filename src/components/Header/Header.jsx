import React from 'react'
import './Header.css'
import headerImg from '../../assets/frontend_assets/header_img.png'

const Header = () => {
  return (
    <section
      className="relative w-full my-8 h-55 sm:h-75 md:h-95 lg:h-105 xl:h-120 bg-no-repeat sm:bg-contain bg-cover"
      style={{ backgroundImage: `url(${headerImg})` }}
    >
      <div className="absolute bottom-6 left-4 sm:bottom-10 sm:left-10 max-w-full sm:max-w-[70%] md:max-w-[55%] flex flex-col items-start gap-3 sm:gap-4 animate-fadeIn">
        
        <h2 className="text-white font-medium text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-tight">
          Order Your <br /> Favorite Food Here
        </h2>

        <p className="text-white text-xs sm:text-sm md:text-base leading-relaxed line-clamp-3 sm:line-clamp-none">
          Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingredients and culinary expertise.
          Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time.
        </p>

        <button className="bg-white text-[#ff6347] cursor-pointer font-medium rounded-full px-5 py-2 sm:px-6 sm:py-2.5 md:px-8 md:py-3 text-sm sm:text-base transition hover:bg-gray-100">
          View Menu
        </button>

      </div>
    </section>
  )
}

export default Header