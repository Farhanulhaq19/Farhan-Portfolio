'use client'

import React from 'react'
import SectionTitle from '@/components/ui/SectionTitle'
import Button from '@/components/ui/Button'
import { motion } from 'framer-motion'
import { FaCheckCircle, FaDownload } from 'react-icons/fa'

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
        <SectionTitle 
          title='About Me' 
          subtitle='Software Engineer | Flutter Developer | Web Developer'
          centered={false}
        />
        
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className='text-gray-700 text-lg mb-6 leading-relaxed'>
              I am a 6th-semester BSSE student at Riphah International University with hands-on experience building mobile apps and web platforms. My technical toolkit includes Flutter, Dart, C++, Python, React, TypeScript, and SQL.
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
            <div className='relative h-[400px] rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center'>
              <div className='text-center p-8'>
                <div className='text-7xl mb-4'>📱</div>
                <h3 className='text-2xl font-bold text-secondary mb-2'>Farhan Ul Haq</h3>
                <p className='text-primary font-semibold'>Software Engineer</p>
                <div className='mt-6 space-y-2 text-gray-700'>
                  <p><strong>Email:</strong> Farhanulhaq019@gmail.com</p>
                  <p><strong>Phone:</strong> 0332-1931887</p>
                  <p><strong>Location:</strong> Islamabad, Pakistan</p>
                </div>
              </div>
            </div>
            <div className='absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-xl shadow-xl'>
              <p className='text-3xl font-bold'>6th</p>
              <p className='text-sm'>Semester BSSE</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
