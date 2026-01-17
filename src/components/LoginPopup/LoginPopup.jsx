import React, { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/frontend_assets/assets'

const LoginPopup = ({setShowLogin}) => {

  const [currState , setCurrState] = useState("Sign Up")

  return (
    <div className='fixed inset-0 z-50 bg-black/60 grid place-items-center'>
      <form className='w-[90%] max-w-sm bg-white rounded-2xl shadow-xl p-8 flex flex-col gap-6 animate-fadeIn'>
        
        <div className="flex justify-between items-center">
          <h2 className='text-lg font-semibold'>{currState}</h2>
          <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="close" className='w-4 cursor-pointer'/>
        </div>
         
        <div className='flex flex-col gap-4'>
          {
            currState === "Sign Up" && (
              <input type="text" placeholder='Your name' required className='w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#ff6347]/40'/>
            )
          }
          <input type="email" placeholder='Your email' required className='w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#ff6347]/40'/>
          <input type="password" placeholder='password' required className='w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-[#ff6347]/40'/>
        </div>

        <button className='w-full py-2 rounded-lg bg-[#ff6347] text-white font-medium hover:bg-[#ff4c2f] transition'>{currState === "Sign Up" ? "Create account" : "Login"}</button>
        
        <div className="flex items-start gap-2 text-xs text-gray-600">
          <input type="checkbox" required className='mt-1'/>
          <p>By continuing, i agree to the terms of use & privacy policy.</p>
        </div>

        {
          currState === "Login" ? 
          <p className='text-sm text-gray-600'>Create a new account?{" "} <span onClick={() => setCurrState("Sign Up")} className='text-[#ff6347] font-medium cursor-pointer hover:underline'>Click here</span></p>
          :
          <p className='text-sm text-gray-600'>Already have an account?{' '} <span onClick={() => setCurrState("Login")} className='text-[#ff6347] font-medium cursor-pointer hover:underline'>Login here</span></p>
        }
      </form>
    </div>
  )
}

export default LoginPopup