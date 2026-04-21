'use client'

import React from 'react'
import SectionTitle from '@/components/ui/SectionTitle'
import { hobbies } from '@/lib/data/hobbies'
import { motion } from 'framer-motion'
import * as Icons from 'react-icons/fa'

const Hobbies: React.FC = () => {
  return (
    <section id='hobbies' className='py-20 bg-gray-50'>
      <div className='container mx-auto px-4'>
        <SectionTitle 
          title='My Hobbies' 
          subtitle='Things I love to do in my free time'
        />
        
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {hobbies.map((hobby, index) => {
            const IconComponent = (Icons as any)[hobby.icon]
            return (
              <motion.div
                key={hobby.id}
                initial={{ opacity: 0, rotateY: 90 }}
                whileInView={{ opacity: 1, rotateY: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className='bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300'
              >
                <div className='flex items-center gap-4 mb-4'>
                  <div className='w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center'>
                    {IconComponent && <IconComponent className='text-2xl text-primary' />}
                  </div>
                  <h3 className='text-xl font-bold text-secondary'>
                    {hobby.name}
                  </h3>
                </div>
                <p className='text-gray-600'>
                  {hobby.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Hobbies
