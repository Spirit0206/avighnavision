import React from 'react'
import Title from './Title'
import { assets } from '../assets/assets'
import { motion } from 'motion/react'

const OurWork = () => {
    const workData=[
        {
            title:'AI Chatbot Assistant',
            description:'We developed a smart AI-powered chatbot that can understand and answer questions based on large volumes of company data. It helps users quickly find accurate information without manually searching through documents.',
            image:assets.achat
        },
         {
            title:'Water Quality Analysis System',
            description:'We built a machine learning-based system that analyzes water quality and predicts whether it is safe or not. Enables better monitoring and decision-making for environmental and public health safety.',
            image:assets.ml
        },
         {
            title:'Avighna Vision Web Platform',
            description:'We designed and developed a modern, responsive web platform that represents our company and services with a clean and professional user experience, Strengthens digital presence.',
            image:assets.webd
        }

    ]
  return (
    <motion.div
    initial="hidden"
    whileInView="visible"
    transition={{staggerChildren:0.2}}
    viewport={{once:true}}
  id="our-work"
  className="relative flex flex-col items-center gap-5 px-4 sm:px-12 lg:px-24 xl:px-40 pt-10 text-white bg-gray-950"
>
  <Title
    title="Our latest work"
    desc="We take pride in delivering impactful solutions that solve real-world problems and create measurable value."
  />

  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
    {workData.map((work, index) => (
      <div
        key={index}
        className="relative group w-full cursor-pointer transition-all duration-500 hover:scale-105"
      >
        {/* 🔥 Glow */}
        <div className="absolute inset-0 rounded-xl blur-2xl opacity-0 group-hover:opacity-60 transition-all duration-500 bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#6D28D9]"></div>

        {/* 🟣 Border Wrapper */}
        <div className="relative w-full p-[1px] rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#6D28D9]">
          
          {/* 🧩 Card */}
          <div className="bg-gray-950 rounded-xl p-4 h-full flex flex-col justify-between">
            
            <motion.div
            initial={{opacity:0,y:30}}
            whileInView={{opacity:1,y:0}}
            transition={{duration:0.5, delay:index*0.2}}
            viewport={{once:true}}
            >
              <img
                src={work.image}
                alt=""
                className="w-full h-52 object-cover rounded-lg"
              />

              <h3 className="mt-3 mb-2 text-lg font-semibold">
                {work.title}
              </h3>

              <p className="text-sm opacity-60">
                {work.description}
              </p>
            </motion.div>

            {/* 🔘 Button */}
            <button className="mt-4 w-max flex items-center gap-2 bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#6D28D9] text-white text-sm px-6 py-2 rounded-full cursor-pointer hover:scale-105 transition-all">
              Know More
              <img src={assets.arrow_icon} alt="" className="w-4" />
            </button>

          </div>
        </div>
      </div>
    ))}
  </div>
</motion.div>
  )
}

export default OurWork
