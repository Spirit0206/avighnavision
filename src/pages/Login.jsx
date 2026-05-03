import React, { useContext } from 'react'
import { useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContent } from '../context/AppContext'
import { toast } from 'react-toastify'

import axios from 'axios'


const login = () => {

  const navigate=useNavigate()

  const {backendUrl, setisLoggedIn, getuserData} =useContext(AppContent)


  const [state,setState] = useState('Sign Up')
  const [name,setName] = useState('')
  const [password, setPassword] =useState('')
  const [email,setEmail] = useState('')

  const onSubmitHandler = async (e)=>{

    try{
      e.preventDefault();
      axios.defaults.withCredentials=true

      if (state==='SignUp'){
       const {data}= await axios.post(backendUrl + '/api/auth/register',{name,email,password})

       if (data.success){
        setisLoggedIn(true)
        getuserData()
        navigate('/')
       }else{
        toast.error(data.message)
       }
      }else{
        const {data}= await axios.post(backendUrl + '/api/auth/login',{email,password})

        if (data.success){
        setisLoggedIn(true)
        getuserData()
        navigate('/')
       }else{
        toast.error(data.message)
       }
      }
    }catch(error){
      toast.error(error.message)
    }
  }


  return (
   <div
  className="flex items-center justify-center min-h-screen px-6 sm:px-0 text-white bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: `url(${assets.bgdark})` }}
>
  {/* Logo */}
  <img
    onClick={() => navigate('/')}
    src={assets.logo}
    alt=""
    className="absolute left-5 sm:left-20 top-5 w-60 sm:w-50 cursor-pointer"
  />

  {/* 🔥 Card Wrapper */}
  <div className="relative group w-full max-w-md transition-all duration-500 hover:scale-105">

    {/* 🔥 Glow */}
    <div className="absolute inset-0 rounded-xl blur-2xl opacity-0 group-hover:opacity-60 transition-all duration-500 bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#6D28D9]"></div>

    {/* 🟣 Gradient Border */}
    <div className="relative p-[1px] rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#6D28D9]">

      {/* 🧩 Login Card */}
      <div className="bg-gray-950 p-8 rounded-xl relative z-10">

        <h2 className="text-3xl font-bold text-center mb-2">
          {state === 'Sign Up' ? 'Create Account' : 'Login'}
        </h2>

        <p className="text-center text-sm mb-6 text-gray-300">
          {state === 'Sign Up' ? 'Create Your Account' : 'Login Your Account'}
        </p>

        <form onSubmit={onSubmitHandler}>

          {state === "Sign Up" && (
            <div className="mb-4 flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-900 border border-gray-700">
              <img src={assets.person_icon} alt="" />
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                className="bg-transparent outline-none w-full text-white placeholder-gray-400"
                type="text"
                placeholder="Full Name"
                required
              />
            </div>
          )}

          <div className="mb-4 flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-900 border border-gray-700">
            <img src={assets.mail_icon} alt="" />
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="bg-transparent outline-none w-full text-white placeholder-gray-400"
              type="email"
              placeholder="Email Id"
              required
            />
          </div>

          <div className="mb-4 flex items-center gap-3 px-4 py-3 rounded-xl bg-gray-900 border border-gray-700">
            <img src={assets.lock_icon} alt="" />
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="bg-transparent outline-none w-full text-white placeholder-gray-400"
              type="password"
              placeholder="Password"
              required
            />
          </div>

          <p
            onClick={() => navigate('/reset-password')}
            className="mb-6 text-blue-500 text-right cursor-pointer hover:text-blue-400 transition"
          >
            Forgot Password!
          </p>

          {/* 🔘 Button */}
          <button className="w-full py-2.5 rounded-full bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#6D28D9] text-white font-medium hover:scale-105 transition-all">
            {state}
          </button>
        </form>

        {state === 'Sign Up' ? (
          <p className="text-center text-xs mt-6">
            Already have an account?
            <span
              onClick={() => setState('Login')}
              className="text-blue-500 cursor-pointer underline ml-1 hover:text-blue-400"
            >
              Login here
            </span>
          </p>
        ) : (
          <p className="text-gray-400 text-center text-xs mt-6">
            Don't have an account?
            <span
              onClick={() => setState('Sign Up')}
              className="text-blue-500 cursor-pointer underline ml-1 hover:text-blue-400"
            >
              Sign Up
            </span>
          </p>
        )}

      </div>
    </div>
  </div>
</div>
  )
}

export default login
