import React, { useContext } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'

const PlaceOrder = () => {

  const {getTotalCartAmount} = useContext(StoreContext)

  return (
    <form className='w-[90%] lg:w-[80%] mx-auto mt-24 flex flex-col lg:flex-row gap-12 px-4'>

      {/* left */}
      <div className='flex-1 max-w-xl bg-white p-10 rounded-2xl shadow-lg'>
        <p className='text-2xl font-semibold mb-8'>Delivery Information</p>
        <div className='flex gap-3'>
          <input type="text" placeholder='First name' className='w-full mt-4 px-4 py-3 border border-[#ff6347]/20 rounded-lg outline-none focus:ring-2 focus:ring-[#ff6347]/40 placeholder:text-[#ff6347]/50'/>
          <input type="text" placeholder='Last name' className='w-full mt-4 px-4 py-3 border border-[#ff6347]/20 rounded-lg outline-none focus:ring-2 focus:ring-[#ff6347]/40 placeholder:text-[#ff6347]/50'/>
        </div>
        <input type="email" placeholder='Email address' className='w-full mt-4 px-4 py-3 border border-[#ff6347]/20 rounded-lg outline-none focus:ring-2 focus:ring-[#ff6347]/40 placeholder:text-[#ff6347]/50'/>
        <input type="text" placeholder='Street' className='w-full mt-4 px-4 py-3 border border-[#ff6347]/20 rounded-lg outline-none focus:ring-2 focus:ring-[#ff6347]/40 placeholder:text-[#ff6347]/50'/>
        <div className='flex gap-3'>
          <input type="text" placeholder='City' className='w-full mt-4 px-4 py-3 border border-[#ff6347]/20 rounded-lg outline-none focus:ring-2 focus:ring-[#ff6347]/40 placeholder:text-[#ff6347]/50'/>
          <input type="text" placeholder='State' className='w-full mt-4 px-4 py-3 border border-[#ff6347]/20 rounded-lg outline-none focus:ring-2 focus:ring-[#ff6347]/40 placeholder:text-[#ff6347]/50'/>
        </div>
        <div className='flex gap-3'>
          <input type="text" placeholder='Zip code' className='w-full mt-4 px-4 py-3 border border-[#ff6347]/20 rounded-lg outline-none focus:ring-2 focus:ring-[#ff6347]/40 placeholder:text-[#ff6347]/50'/>
          <input type="text" placeholder='Country' className='w-full mt-4 px-4 py-3 border border-[#ff6347]/20 rounded-lg outline-none focus:ring-2 focus:ring-[#ff6347]/40 placeholder:text-[#ff6347]/50'/>
        </div>
        <input type="text" placeholder='Phone' className='w-full mt-4 px-4 py-3 border border-[#ff6347]/20 rounded-lg outline-none focus:ring-2 focus:ring-[#ff6347]/40 placeholder:text-[#ff6347]/50'/>
      </div>

      {/* right */}
      <div className='flex-1 max-w-lg'>
        <div className='bg-white p-10 rounded-2xl shadow-lg'>
          <h2 className="text-xl font-semibold mb-6">Cart Totals</h2>
          <div className='space-y-4'>
            <div className='flex justify-between text-gray-600'>
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="flex justify-between text-gray-600">
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
            </div>
            <hr />
            <div className="flex justify-between font-semibold">
              <p>Total</p>
              <b>${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount()+2}</b>
            </div>
          </div>
          <button className='mt-8 w-full py-3 rounded-lg bg-[#ff6347] text-white font-medium cursor-pointer hover:bg-[#ff4c2f] transition'>PROCEED TO PAYMENT</button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder