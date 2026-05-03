import React, { useContext, useEffect } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios'
import { AppContent } from '../context/AppContext'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const emailverify = () => {

  axios.defaults.withCredentials=true;

  const navigate=useNavigate()

  const {backendUrl,userData,isLoggedIn,getuserData}=useContext(AppContent)

  const inputrefs=React.useRef([])

  const handleInput=(e,index)=>{

    if(e.target.value.length>0 && index<inputrefs.current.length-1){
      inputrefs.current[index+1].focus();
    }
  }

  const handleKeyDown=(e,index)=>{
    if(e.key==='Backspace' && e.target.value==='' && index>0){
      inputrefs.current[index-1].focus();
    }
  }

  const handlePaste=(e)=>{
    const paste=e.clipboardData.getData('text');
    const pasteArray=paste.split('');
    pasteArray.forEach((char,index)=>{
      if(inputrefs.current[index]){
        inputrefs.current[index].value=char;
      }
    })
  }

  const onSubmitHandler=async(e)=>{
    try{
      e.preventDefault();
      const otpArray=inputrefs.current.map(e=>e.value)
      const otp=otpArray.join('')

      const {data}=await axios.post(backendUrl+'/api/auth/verify-account',{otp})

      if(data.success){
        toast.success(data.message)
        getuserData()
        navigate('/')
      }else{
        toast.error(data.message)
      }
    }catch(error){
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    isLoggedIn && userData && userData.isAccountVerified && navigate('/')
  },[isLoggedIn,userData])

  return (
     <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-r from-black to-green-950'>
      <img onClick={()=>navigate('/')}src={assets.logo} alt="" className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'/>
      <form onSubmit={onSubmitHandler}className='bg-[#0A1A0A] p-8 rounded-lg shadow-lg w-96 text-sm'>
        <h1 className='text-white text-2xl font-semibold text-center mb-4'>Email Verify OTP</h1>
        <p className='text-center mb-6 text-gray-400'>
          Enter the 6 digit code sent to your email.
        </p>
        <div className='flex justify-between mb-8' onPaste={handlePaste}>
          {Array(6).fill(0).map((_,index)=>(
            <input type="text" maxLength='1'key={index} required
            className='w-12 h-12 bg-[#151F15] text-white text-center text-xl rounded-md'
            ref={e=>inputrefs.current[index]=e}
            onInput={(e)=>handleInput(e,index)}
            onKeyDown={(e)=>handleKeyDown(e,index)}/>
          ))}

        </div>
        <button className='w-full py-3 rounded-full bg-gradient-to-r from-gray-900 to-green-900 hover:from-gray-800 hover:to-green-800 text-white font-medium cursor-pointer'>Verify Email</button>
      </form>
    </div>
  )
}

export default emailverify
