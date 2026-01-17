import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'

const Cart = () => {

  const {food_list , cartItems , removeFromCart , getTotalCartAmount} = useContext(StoreContext)

  const navigate = useNavigate()

  return (
    <div className='w-[90%] lg:w-[80%] mx-auto mt-25 px-4'>
      <div className="overflow-x-auto">
        <div className="grid grid-cols-[1fr_1.5fr_1fr_1fr_1fr_0.5fr] items-center text-gray-500 text-sm md:text-base">
          <p>Items</p>
          <p className='text-center'>Title</p>
          <p className='text-center'>Price</p>
          <p className='text-center'>Quantity</p>
          <p className='text-center'>Total</p>
          <p className='text-center'>Remove</p>
        </div>
        
        <hr className='my-3 border-gray-200'/>

        {
          food_list.map((item , index) => {
            if (cartItems[item._id]>0) {
              return (
                <div key={index}>
                  <div className='grid grid-cols-[1fr_1.5fr_1fr_1fr_1fr_0.5fr] items-center my-2 text-sm md:text-base'>
                    <img src={item.image} alt="image" className='w-12 rounded'/>
                    <p className='text-center'>{item.name}</p>
                    <p className='text-center'>${item.price}</p>
                    <p className='text-center'>{cartItems[item._id]}</p>
                    <p className='text-center'>${item.price*cartItems[item._id]}</p>
                    <p onClick={() => removeFromCart(item._id)} className='text-center cursor-pointer text-red-500'>X</p>
                  </div>
                  <hr className="border-gray-200"/>
                </div>
              )
            }
          })
        }
      </div>

      <div className="mt-20 flex flex-col md:flex-row gap-10">
        <div className='flex-1 flex flex-col gap-5'>
          <h2 className='text-xl font-semibold'>Cart Totals</h2>
          <div>
            <div className='flex justify-between text-gray-600'>
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className='flex justify-between text-gray-600'>
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
            </div>
            <hr />
            <div className='flex justify-between font-semibold'>
              <p>Total</p>
              <b>${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount()+2}</b>
            </div>
          </div>
          <button onClick={() => navigate('/place-order')} className='bg-[#ff6347] text-white py-3 rounded w-[200px] cursor-pointer'>PROCEED TO CHECKOUT</button>
        </div>

        <div className='flex-1'>  
          <p className='text-gray-600'>If you have a promo code, Enter it here</p>
          <div className="mt-3 flex bg-gray-200 rounded overflow-hidden">
            <input type="text" placeholder='Promo Code' className='flex-1 bg-transparent px-3 outline-none'/>
            <button className='bg-black text-white px-6 py-3 cursor-pointer'>Submit</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart