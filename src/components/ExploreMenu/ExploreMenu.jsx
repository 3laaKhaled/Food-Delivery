import React from 'react'
import './ExploreMenu.css'
import { menu_list } from "../../assets/frontend_assets/assets";

const ExploreMenu = ({category , setCategory}) => {
  return (
    <section className='flex flex-col gap-6' id='explore-menu'>
      <h1 className='text-[#262626] font-medium text-2xl md:text-3xl'>Explore our Menu</h1>
      <p className='max-w-full md:max-w-[60%] text-[#808080] text-sm md:text-base'>Choose from a diverse menu featuring a delectable array of dishes. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time.</p>
      <div className="flex gap-6 md:gap-7 overflow-x-auto scrollbar-hide py-4">
        {
          menu_list.map((item , index) => {
            return (
              <div 
                onClick={() => setCategory(prev => prev === item.menu_name ? "All" : item.menu_name)}
                key={index}
                className='flex flex-col items-center gap-2 cursor-pointer shrink-0'>
                <img src={item.menu_image} alt={item.menu_name} className={`w-20 sm:w-24 md:w-28 rounded-full transition p-1 ${ category === item.menu_name ? "border-4 border-[#ff6347]" : "border-4 border-transparent"}`} 
                />
                <p className="text-[#747474] text-sm sm:text-base md:text-lg">{item.menu_name}</p>
              </div>
            )
          })
        }
      </div>
      <hr className="h-0.5 bg-[#e2e2e2] border-none rounded-full" />
      
    </section>
  )
}

export default ExploreMenu