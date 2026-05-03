import React from 'react'
import Navbar from '../components/Navbar'
import Header from '../components/Header'
import Services from '../components/Services'
import OurWork from '../components/OurWork'
import Team from '../components/Team'
import ContactUs from '../components/ContactUs'
import Footer from '../components/Footer'

const home = () => {
  return (
    <div className=''>
      <Navbar/>
      <Header/>
      <Services/>
      <OurWork/>
      <Team/>
      <ContactUs/>
      <Footer/>
    </div>
  )
}

export default home
