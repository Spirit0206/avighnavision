import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContent } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { motion } from "motion/react"

const Navbar = () => {

  const navigate = useNavigate()
  const { userData, backendUrl, setuserData, setisLoggedIn } = useContext(AppContent)

  const [sidebarOpen, setsidebarOpen] = useState(false)

  const sentVerificationOtp = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(backendUrl + '/api/auth/send-verify-otp')
      if (data.success) {
        navigate('/email-verify')
        toast.success(data.message)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const logout = async () => {
    try {
      axios.defaults.withCredentials = true
      const { data } = await axios.post(backendUrl + '/api/auth/logout')
      data.success && setisLoggedIn(false)
      data.success && setuserData(false)
      navigate('/')
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className='flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-20 font-medium text-white 
      
      bg-transparent backdrop-blur-md border-b border-white/10'
    >

      <img src={assets.logo} alt="" className='w-60 sm:w-50' />

      <div className={`text-white sm:text-sm ${!sidebarOpen ? 'max-sm:w-0 overflow-hidden' : 'max-sm:w-60 max-sm:pl-10'} 
      max-sm:fixed top-0 right-0 max-sm:min-h-screen max-sm:h-full max-sm:flex-col 
      max-sm:bg-gray-950 max-sm:text-white max-sm:pt-20 
      flex sm:items-center gap-5 transition-all`}>

        <img src={assets.close_icon} alt="" className='w-5 absolute right-4 top-4 sm:hidden' onClick={() => setsidebarOpen(false)} />

        <a href="#" className="transition-all duration-300 sm:hover:text-[#C084FC]">Home</a>
        <a href="#Services" className="transition-all duration-300 sm:hover:text-[#C084FC]">Services</a>
        <a href="#our-work" className="transition-all duration-300 sm:hover:text-[#C084FC]">Our Work</a>
        <a href="#contact-us" className="transition-all duration-300 sm:hover:text-[#C084FC]">Contact Us</a>

        {userData ?
          <div className='w-9 h-9 flex justify-center items-center rounded-full bg-gradient-to-r from-gray-900 to-green-900 text-white relative group'>
            {userData.name[0].toUpperCase()}
            <div className='absolute hidden group-hover:block top-0 right-0 z-10 text-white rounded pt-10'>
              <ul className='list-none m-0 p-2 bg-black text-sm'>
                {
                  !userData.isAccountVerified &&
                  <li onClick={sentVerificationOtp} className='py-1 px-2 hover:bg-gray-900 cursor-pointer'>Verify Email</li>
                }
                <li onClick={logout} className='py-1 px-2 hover:bg-gray-900 cursor-pointer pr-10'>Logout</li>
              </ul>
            </div>
          </div>
          :
          <div className='max-sm:mt-5 max-sm:pt-5 max-sm:border-t max-sm:border-gray-800 flex justify-center max-w-xs'>
            <button onClick={() => navigate('/login')} className='text-sm flex items-center gap-2 bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#6D28D9] text-white px-5 py-2 rounded-full cursor-pointer hover:scale-103 transition-all'>
              Login
            </button>
          </div>
        }
      </div>

      <div className='flex items-center gap-2 sm:gap-4'>
        <img src={assets.menu_icon} alt="" onClick={() => setsidebarOpen(true)} className='w-8 sm:hidden' />

        <a href="#contact-us" className='text-sm max-sm:hidden flex items-center gap-2 bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#6D28D9] text-white px-6 py-2 rounded-full cursor-pointer hover:scale-103 transition-all'>
          Connect <img src={assets.arrow_icon} alt="" width={14} />
        </a>
      </div>

    </motion.div>
  )
}

export default Navbar