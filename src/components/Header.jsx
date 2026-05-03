import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AppContent } from '../context/AppContext'
import { motion } from "motion/react"

const Header = () => {

  const { userData } = useContext(AppContent)

  return (
    <div
      id='header'
      className="relative flex flex-col items-center justify-center gap-6 py-16 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden text-white bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${assets.header_image})` }}  // 👈 girl image as background
    >

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 max-w-5xl">

        <h1 className='text-4xl sm:text-5xl md:text-6xl xl:text-[40px] font-medium xl:leading-[55px]'>
          Welcome to{" "}
          <span className="bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#6D28D9] bg-clip-text text-transparent">
            Avighna Vision.
          </span>
        </h1>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className='text-3xl sm:text-4xl md:text-5xl xl:text-[78px] font-medium xl:leading-[84px]'
        >
          Building the Future with{" "}
          <span className='bg-gradient-to-r from-[#A855F7] via-[#7C3AED] to-[#6D28D9] bg-clip-text text-transparent'>
            Engineering Intelligence.
          </span>{" "}
          Delivering Impact.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
          viewport={{ once: true }}
          className='text-sm sm:text-lg font-medium text-gray-200'
        >
          We focused on delivering next-generation AI and data-powered solutions. We combine innovation, strategy, and engineering excellence to help businesses unlock their true potential in a digital-first world.
        </motion.p>

      </div>

    </div>
  )
}

export default Header