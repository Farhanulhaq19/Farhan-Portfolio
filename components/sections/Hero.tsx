'use client'

import React from 'react'
import Button from '@/components/ui/Button'
import { motion } from 'framer-motion'
import { FaDownload, FaCode, FaMobile, FaRocket } from 'react-icons/fa'
import Image from 'next/image'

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
            <p className='text-primary text-xl mb-2 font-semibold'>Hello, I'm</p>
            <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold mb-4'>
              Farhan Ul Haq
            </h1>
            <h2 className='text-3xl md:text-4xl text-gray-300 mb-6 font-semibold'>
              Software Engineer
            </h2>
            
            <p className='text-xl text-gray-300 mb-4 max-w-lg leading-relaxed'>
              <span className='font-bold text-white'>BSSE student</span> at{' '}
              <span className='font-bold text-primary'>Riphah International University</span> with{' '}
              <span className='font-bold text-white'>hands-on experience</span> in{' '}
              <span className='text-primary font-semibold'>Flutter</span>,{' '}
              <span className='text-primary font-semibold'>React</span>,{' '}
              <span className='text-primary font-semibold'>Python</span>, and{' '}
              <span className='text-primary font-semibold'>C++</span>.
            </p>
            
            <div className='flex flex-wrap gap-6 mb-8'>
              <div className='flex items-center gap-2'>
                <FaCode className='text-primary' />
                <span className='text-gray-300'>Clean Code</span>
              </div>
              <div className='flex items-center gap-2'>
                <FaMobile className='text-primary' />
                <span className='text-gray-300'>Mobile First</span>
              </div>
              <div className='flex items-center gap-2'>
                <FaRocket className='text-primary' />
                <span className='text-gray-300'>Fast Performance</span>
              </div>
            </div>
            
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
              <a href='https://github.com/Farhanulhaq19' target='_blank' className='text-white hover:text-primary transition-colors font-medium'>
                GitHub
              </a>
              <a href='https://www.linkedin.com/in/farhan-ul-haq-89b867366/' target='_blank' className='text-white hover:text-primary transition-colors font-medium'>
                LinkedIn
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className='relative flex justify-center'
          >
            <div className='relative w-80 h-80 lg:w-[450px] lg:h-[500px]'>
              <div className='absolute inset-0 rounded-2xl border-4 border-primary'></div>
              <div className='w-full h-full rounded-2xl overflow-hidden border-4 border-white shadow-2xl'>
                <Image
                  src='/images/profile.jpg'
                  alt='Farhan Ul Haq'
                  fill
                  className='object-cover'
                  priority
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
