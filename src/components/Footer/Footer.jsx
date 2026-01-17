import React from 'react'
import './Footer.css'
import { assets } from '../../assets/frontend_assets/assets'

const Footer = () => {
  return (
    <footer className='mt-16 bg-[#323232] text-[#d9d9d9] px-6 md:px-[8vw] pt-20 pb-6' id='footer'>
      <div className="grid gap-12 md:grid-cols-3">

        {/* left */}
        <div className="flex flex-col gap-5">
          <img src={assets.logo} alt="logo" className='w-36'/>
          <p className='text-sm leading-relaxed max-w-md'>Tomato connects you with the best local restaurants and delivers your favorite meals fast and fresh — right to your door.</p>
          <div className='flex gap-4'>
            <img src={assets.facebook_icon} alt="facebook icon" className="w-10 cursor-pointer hover:opacity-80 transition"/>
            <img src={assets.twitter_icon} alt="twitter icon" className="w-10 cursor-pointer hover:opacity-80 transition"/>
            <img src={assets.linkedin_icon} alt="linkedin icon" className="w-10 cursor-pointer hover:opacity-80 transition"/>
          </div>
        </div>

        {/* center */}
        <div className="flex flex-col gap-5">
          <h2 className='text-white font-semibold text-lg'>COMPANY</h2>
          <ul className="flex flex-col gap-2 text-sm">
            <li className="cursor-pointer hover:text-white transition">Home</li>
            <li className="cursor-pointer hover:text-white transition">About Us</li>
            <li className="cursor-pointer hover:text-white transition">Delivery</li>
            <li className="cursor-pointer hover:text-white transition">Privacy Policy</li>
          </ul>
        </div>

        {/* right */}
        <div className="flex flex-col gap-5">
          <h2 className='text-white font-semibold text-lg'>GET IN TOUCH</h2>
          <ul className='flex flex-col gap-2 text-sm'>
            <li>+1-212-456-7890</li>
            <li>contact@tomato.com</li>
          </ul>
        </div>
      </div>

      <hr className="my-8 border-gray-500"/>

      <p className="text-center text-sm text-gray-400">copyright 2026 © tomato.com - All Right Reserved</p>
    </footer>
  )
}

export default Footer