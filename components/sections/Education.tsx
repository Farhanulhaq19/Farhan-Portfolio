'use client'

import React from 'react'
import SectionTitle from '@/components/ui/SectionTitle'
import { education } from '@/lib/data/education'
import { motion } from 'framer-motion'
import { FaGraduationCap } from 'react-icons/fa'

const Education: React.FC = () => {
  return (
    <section id='education' className='py-20 bg-white'>
      <div className='container mx-auto px-4'>
        <SectionTitle 
          title='Education' 
          subtitle='My academic journey and qualifications'
        />
        
        <div className='max-w-4xl mx-auto'>
          {education.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className='relative pl-12 pb-12 last:pb-0'
            >
              <div className='absolute left-0 top-0'>
                <div className='w-8 h-8 bg-primary rounded-full flex items-center justify-center'>
                  <FaGraduationCap className='text-white text-sm' />
                </div>
                {index < education.length - 1 && (
                  <div className='absolute top-8 left-4 w-0.5 h-full bg-primary/30'></div>
                )}
              </div>
              
              <div className='bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300'>
                <div className='flex flex-wrap justify-between items-start mb-3'>
                  <h3 className='text-xl font-bold text-secondary'>
                    {item.degree}
                  </h3>
                  <span className='px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold'>
                    {item.year}
                  </span>
                </div>
                <p className='text-primary font-semibold mb-2'>
                  {item.institution}
                </p>
                <p className='text-gray-600'>
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
