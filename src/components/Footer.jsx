import React from 'react'
import { assets } from '../assets/assets'
import { motion } from 'motion/react'

const Footer = () => {
  return (
    <motion.div 
    initial={{opacity:0,y:50}}
    whileInView={{opacity:1,y:0}}
    transition={{duration:0.8}}
    viewport={{once:true}}
    className='bg-gray-950 pt-10 mt-5 px-4 sm:px-10 lg:px-24 xl:px-40 text-white'>
      <hr className='border-gray-600 my-6'/>
      {/*Footer Top*/}
        <div className='flex justify-between lg:items-center max-lg:flex-col gap-10'>
            <motion.div 
            initial={{opacity:0,x:-30}}
            whileInView={{opacity:1,x:0}}
            transition={{duration:0.6, delay:0.2}}
            viewport={{once:true}}
            className='space-y-5 text-sm text-gray-400'>
                <img src={assets.logo} alt="" className='w-32 sm:w-44'/>
                <p className='max-w-md'>From Strategy to execution, we craft digital solutions that move your business forward.</p>
                <ul className='flex gap-8'>
                    <li><a className='hover:text-primary' href="#">Home</a></li>
                    <li><a className='hover:text-primary' href="#Services">Services</a></li>
                    <li><a className='hover:text-primary' href="#our-work">Our Work</a></li>
                    <li><a className='hover:text-primary' href="#contact-us">Contact Us</a></li>
                </ul>
            </motion.div>
            <motion.div 
            initial={{opacity:0,x:30}}
            whileInView={{opacity:1,x:0}}
            transition={{duration:0.6, delay:0.3}}
            viewport={{once:true}}
            className='text-gray-400 '>
                <h3 className='font-semibold'>Subscribe to our newsletter</h3>
                <p className='text-sm mt-2 mb-6'>The latest news, articles and resources, sent to your inbox weekly.</p>
                <div className='flex gap-2 text-sm'>
                    <input type="email" placeholder='Enter Your Email' className='w-full p-3 text-sm outline-none rounded text-white bg-transparent border-gray-400'/>
                    <button className='bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#6D28D9] cursor-pointer hover:scale-103 transition-all text-white rounded px-6'>Subscribe</button>
                </div>
            </motion.div>
        </div>
        <hr className='border-gray-600 my-6'/>
        {/*Footer Bottom*/}
        <motion.div 
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.5, delay:0.4}}
        viewport={{once:true}}
        className='pb-6 text-sm text-gray-400 flex justify-center sm:justify-between gap-4 flex-wrap'>
          <p>Copyright 2026 © Avighna Vision - All Right Reserved.</p>
          <div className='flex items-center justify-between gap-4'>
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.instagram_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
          </div>
        </motion.div>
      </motion.div>
  )
}

export default Footer
