'use client'

import React from 'react'
import Button from '@/components/ui/Button'
import { motion } from 'framer-motion'
import { FaDownload } from 'react-icons/fa'

const DownloadCV: React.FC = () => {
  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = '/cv/farhan-cv.pdf'
    link.download = 'Farhan-CV.pdf'
    link.click()
  }

  return (
    <section className='py-16 bg-gradient-to-r from-primary to-primary-dark text-white'>
      <div className='container mx-auto px-4 text-center'>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className='text-3xl md:text-4xl font-bold mb-4'>
            Download My CV
          </h2>
          <p className='text-lg mb-8 opacity-90 max-w-2xl mx-auto'>
            Get a detailed overview of my experience, skills, and achievements.
            Available in PDF format.
          </p>
          <Button 
            variant='outline' 
            size='lg'
            onClick={handleDownload}
            className='bg-white text-primary hover:bg-transparent hover:text-white border-white'
          >
            <FaDownload className='mr-2' />
            Download CV
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

export default DownloadCV
