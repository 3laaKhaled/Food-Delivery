import React from 'react'
import './AppDownload.css'
import { assets } from '../../assets/frontend_assets/assets'

const AppDownload = () => {
  return (
    <section className='mt-24 flex justify-center px-4' id='app-download'>
      <div className='w-full max-w-3xl rounded-3xl border border-gray-200 bg-white shadow-md shadow-[#ff6347] hover:shadow-lg transition p-8 md:p-12 text-center'>
        <p className='text-xl sm:text-2xl md:text-3xl font-medium text-[#262626]'>For Better Experience Download <br className="hidden sm:block" /> Tomato App</p>
        <div className='mt-8 flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6'>
          <img src={assets.play_store} alt="play store" className='w-40 sm:w-44 md:w-48 cursor-pointer transition hover:scale-105' />
          <img src={assets.app_store} alt="app store" className='w-40 sm:w-44 md:w-48 cursor-pointer transition hover:scale-105'/>
        </div>
      </div>
    </section>
  )
}

export default AppDownload