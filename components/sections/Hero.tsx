'use client'

import React from 'react'
import Button from '@/components/ui/Button'
import { motion } from 'framer-motion'
import { FaDownload } from 'react-icons/fa'

const Hero: React.FC = () => {
  const handleDownloadCV = () => {
    const link = document.createElement('a')
    link.href = '/cv/Farhan-Ul-Haq_CV.pdf'
    link.download = 'Farhan-Ul-Haq_CV.pdf'
    link.click()
  }

  return (
    <section className='min-h-screen flex items-center bg-gradient-to-br from-secondary to-accent text-white relative overflow-hidden'>
      <div className='absolute inset-0 opacity-10'>
        <div className='absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl'></div>
        <div className='absolute bottom-20 right-10 w-96 h-96 bg-primary rounded-full blur-3xl'></div>
      </div>
      
      <div className='container mx-auto px-4 py-20 relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className='text-primary text-xl mb-2'>Hello, I'm</p>
            <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold mb-4'>
              Farhan Ul Haq
            </h1>
            <h2 className='text-3xl md:text-4xl text-gray-300 mb-6'>
              Software Engineer
            </h2>
            <p className='text-xl text-gray-300 mb-8 max-w-lg'>
              6th semester BSSE student at Riphah International University with hands-on experience in Flutter, React, Python, and C++.
            </p>
            <div className='flex flex-wrap gap-4'>
              <Button variant='primary' size='lg' onClick={handleDownloadCV}>
                <FaDownload className='mr-2' />
                Download CV
              </Button>
              <Button variant='outline' size='lg' onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Contact Me
              </Button>
            </div>
            
            <div className='flex gap-4 mt-8'>
              <a href='https://github.com/Farhanulhaq19' target='_blank' className='text-white hover:text-primary transition-colors'>
                GitHub
              </a>
              <a href='https://www.linkedin.com/in/farhan-ul-haq-89b867366/' target='_blank' className='text-white hover:text-primary transition-colors'>
                LinkedIn
              </a>
              <a href='https://farhan-portfolio-three-theta.vercel.app/' target='_blank' className='text-white hover:text-primary transition-colors'>
                Portfolio
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className='relative'
          >
            <div className='relative w-full h-[400px] lg:h-[500px] bg-gradient-to-br from-primary/30 to-secondary/50 rounded-2xl flex items-center justify-center'>
              <div className='text-center p-8'>
                <div className='text-8xl mb-4'>👨‍💻</div>
                <h3 className='text-2xl font-bold mb-2'>Farhan Ul Haq</h3>
                <p className='text-primary'>Software Engineer</p>
                <p className='text-gray-300 mt-4'>BSSE - 6th Semester</p>
                <p className='text-gray-300'>Riphah International University</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
