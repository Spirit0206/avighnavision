import React from 'react'
import { assets } from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'
import { motion } from 'motion/react'

const Services = () => {
    const servicesData=[
        {
            title:'Artificial Intelligence',
            description: 'Build smart systems that automate processes, enhance decision-making, and improve efficiency using advanced AI technologies.',
            icon:assets.ai,
        },
         {
            title:'Generative AI & Chatbot Solutions',
            description: 'Create powerful AI-driven content, chatbots, and automation tools using cutting-edge generative models tailored to your business needs.',
            icon:assets.chatbot,
        },
         {
            title:'Agentic AI Solutions',
            description: 'Develop autonomous AI agents capable of planning, reasoning, and executing tasks independently to boost productivity and innovation.',
            icon:assets.agent,
        },
         {
            title:'Machine Learning',
            description: 'Leverage predictive models and algorithms to extract insights, detect patterns, and make data-driven decisions.',
            icon:assets.graphic,
        },
         {
            title:'Data Analytics & Business Intelligence',
            description: 'Transform raw data into meaningful insights with advanced analytics, visualization, and business intelligence solutions.',
            icon:assets.data,
        },
         {
            title:'Web Development',
            description: 'Build fast, responsive, and scalable web applications designed for performance, user experience, and business growth.',
            icon:assets.web,
        }
    ]
  return (
    <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{once:true}}
    transition={{staggerChildren:0.2}}
    id="Services" className='relative flex flex-col items-center gap-5 px-4 sm:px-12 lg:px-24 xl:px-40 pt-10 text-white
  bg-gray-950'>
        <Title title='How can we help?' desc='We offer a comprehensive suite of intelligent solutions designed to solve complex business challenges.'/>
        <div className='flex flex-col grid md:grid-cols-2'>
            {servicesData.map((service,index)=>(
                <ServiceCard key={index} service={service} index={index}/>
            ))}
        </div>
      
    </motion.div>
  )
}

export default Services
