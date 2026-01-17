import React, { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/frontend_assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'
import { Menu, X } from 'lucide-react'

const Navbar = ({setShowLogin}) => {

  const navigate = useNavigate()

  const [menu , setMenu] = useState('home')

  const [open, setOpen] = useState(false)

  const {getTotalCartItems} = useContext(StoreContext)

  const linkBase = 'cursor-pointer text-[#49557e] text-lg pb-1 border-b-2 border-transparent hover:border-[#49557e] transition'

  const handleNav = (name , path = null) => {
    setMenu(name)
    setOpen(false)
    if(path) navigate(path)
  }

  return (
    <>
      <nav className='flex items-center justify-between py-5 w-[90%] lg:w-[80%] mx-auto'>
        <img onClick={() => navigate('/')} src={assets.logo} alt="logo"  className='w-36 cursor-pointer'/>
        
        <ul className="hidden md:flex gap-6">
          <Link to="/" onClick={() => handleNav('home')} className={`${linkBase} ${menu === 'home' && 'border-[#49557e]'}`}>Home</Link>
          <a href="#explore-menu" onClick={() => handleNav('menu')} className={`${linkBase} ${menu === 'menu' && 'border-[#49557e]'}`}>Menu</a>
          <a href="#app-download" onClick={() => handleNav('mobile')} className={`${linkBase} ${menu === 'mobile' && 'border-[#49557e]'}`}>Mobile App</a>
          <a href="#footer" onClick={() => handleNav('contact')} className={`${linkBase} ${menu === 'contact' && 'border-[#49557e]'}`}>Contact</a>
        </ul>
  
        <div className="flex items-center gap-6">
          <img src={assets.search_icon} alt="search" className="w-5 cursor-pointer hidden sm:block" />
          
          <div className="relative cursor-pointer">
            <img onClick={() => navigate('/cart')} src={assets.basket_icon} alt="basket" className="w-6" />
            {
              getTotalCartItems() > 0 && (
                <span className="absolute -top-2 -right-2 w-2.5 h-2.5 bg-[#ff6347] rounded-full"></span>
              )
            }
          </div>
          <button onClick={() => setShowLogin(true)} className='hidden sm:block bg-transparent text-[#49557e] border border-[#ff6347] px-6 py-2 rounded-full hover:bg-[#fff4f2] transition cursor-pointer'>Sign In</button>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(true)} className='md:hidden cursor-pointer'>
            <Menu size={26}/>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {
        open && (
          <div className='fixed inset-0 z-50 bg-black/40 flex justify-end'>
            <div className='w-64 bg-white h-full p-6 flex flex-col gap-6 animate-slideIn'>
              <div className='flex justify-between items-center'>
                <span className='font-semibold text-lg'>Menu</span>
                <button onClick={() => setOpen(false)} className='cursor-pointer'><X /></button>
              </div>

              <Link to="/" onClick={() => handleNav('home', '/')} className={linkBase}>Home</Link>
              <a href="#explore-menu" onClick={() => handleNav('menu')} className={linkBase}>Menu</a>
              <a href="#app-download" onClick={() => handleNav('mobile')} className={linkBase}>Mobile App</a>
              <a href="#footer" onClick={() => handleNav('contact')} className={linkBase}>Contact</a>
            
              <button
                onClick={() => { setShowLogin(true); setOpen(false) }}
                className="mt-auto border border-[#ff6347] rounded-full py-2"
              >
                Sign In
              </button>
            </div>
          </div>
        )
      }
    </>
  )
}

export default Navbar