'use client'

import React from 'react'
import SectionTitle from '@/components/ui/SectionTitle'
import Card from '@/components/ui/Card'
import { services } from '@/lib/data/services'
import { motion } from 'framer-motion'
import * as Icons from 'react-icons/fa'

const Services: React.FC = () => {
  return (
    <section id='services' className='py-20 bg-white'>
      <div className='container mx-auto px-4'>
        <SectionTitle 
          title='Our Services' 
          subtitle='We offer a wide range of creative and technical services'
        />
        
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {services.map((service, index) => {
            const IconComponent = (Icons as any)[service.icon]
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className='h-full hover:border-primary border-2 border-transparent'>
                  <div className='text-center'>
                    <div className='w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6'>
                      {IconComponent && <IconComponent className='text-4xl text-primary' />}
                    </div>
                    <h3 className='text-xl font-bold text-secondary mb-4'>
                      {service.title}
                    </h3>
                    <p className='text-gray-600'>
                      {service.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
