import React, { useContext } from 'react'
import './FoodItem.css'
import { assets } from '../../assets/frontend_assets/assets'
import { StoreContext } from '../../context/StoreContext'

const FoodItem = ({id, name, image, price, description}) => {

  const { cartItems , addToCart , removeFromCart } = useContext(StoreContext)

  return (
    <div className='w-full rounded-2xl shadow-md hover:shadow-lg transition animate-fadeIn bg-white'>
      <div className='relative'>
        <img src={image} alt={name} className='w-full h-48 object-cover rounded-2xl' />
        {
          !cartItems[id] ?
          <img src={assets.add_icon_white} alt="add_icon_white" className='absolute bottom-4 right-4 w-9 cursor-pointer rounded-full border border-transparent hover:border-[#ff6347] transition' onClick={() => addToCart(id)} />
          :
          <div className='absolute bottom-4 right-4 flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow'>
            <img onClick={() => removeFromCart(id)} src={assets.remove_icon_red} alt="remove_icon_red" className='w-7 cursor-pointer'/>
            <span className='text-sm font-medium'>{cartItems[id]}</span>
            <img onClick={() => addToCart(id)} src={assets.add_icon_green} alt="add_icon_green" className='w-7 cursor-pointer'/>
          </div>
        }
      </div>
      <div className="p-5 flex flex-col gap-2">
        <div className='flex flex-col gap-1'>
          <p className='text-lg font-medium text-[#262626]'>{name}</p>
          <img src={assets.rating_starts} alt="rating" className='w-16'/>
        </div>
        <p className='text-sm text-[#676767] leading-relaxed line-clamp-2'>{description}</p>
        <p className='text-[#ff6347] text-xl font-semibold mt-2'>${price}</p>
      </div>
    </div>
  )
}

export default FoodItem