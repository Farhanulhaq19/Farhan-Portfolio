'use client'

import React from 'react'
import Button from '@/components/ui/Button'
import { motion } from 'framer-motion'
import { FaCheckCircle, FaDownload } from 'react-icons/fa'
import Image from 'next/image'

const About: React.FC = () => {
  const handleDownloadCV = () => {
    const link = document.createElement('a')
    link.href = '/cv/Farhan-Ul-Haq_CV.pdf'
    link.download = 'Farhan-Ul-Haq_CV.pdf'
    link.click()
  }

  return (
    <section id='about' className='py-20 bg-gray-50'>
      <div className='container mx-auto px-4'>
        <div className='mb-12'>
          <h2 className='text-4xl md:text-5xl font-bold text-primary mb-4'>
            About Me
          </h2>
          <p className='text-gray-600 text-lg'>
            Software Engineer | Flutter Developer | Web Developer
          </p>
          <div className='w-24 h-1 bg-primary mt-4'></div>
        </div>
        
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className='text-gray-700 text-lg mb-6 leading-relaxed'>
              I am a BSSE student at Riphah International University with hands-on experience building mobile apps and web platforms. My technical toolkit includes Flutter, Dart, C++, Python, React, TypeScript, and SQL.
            </p>
            
            <p className='text-gray-700 text-lg mb-6 leading-relaxed'>
              I approach development with an emphasis on clean architecture and user experience, demonstrated through projects like a Firebase-integrated trading app, a Python-based racing game, and this portfolio website. I am currently seeking an internship to deepen my practical knowledge and contribute to meaningful software solutions.
            </p>
            
            <div className='space-y-3 mb-8'>
              {[
                'Flutter/Dart Mobile App Development',
                'React & TypeScript Web Development',
                'C++, Python, Java Programming',
                'Data Structures & Algorithms',
                'Firebase & REST API Integration',
                'Agile Methodologies',
              ].map((item, index) => (
                <div key={index} className='flex items-center gap-3'>
                  <FaCheckCircle className='text-primary text-xl flex-shrink-0' />
                  <span className='text-gray-700'>{item}</span>
                </div>
              ))}
            </div>
            
            <Button variant='primary' size='lg' onClick={handleDownloadCV}>
              <FaDownload className='mr-2' />
              Download CV
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className='relative'
          >
            <div className='relative h-[450px] rounded-2xl overflow-hidden shadow-2xl'>
              <Image
                src='/images/profile.jpg'
                alt='Farhan Ul Haq'
                fill
                className='object-cover'
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
