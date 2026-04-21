'use client'

import React from 'react'
import { stats } from '@/lib/data/stats'
import StatCard from '@/components/ui/StatCard'
import { motion } from 'framer-motion'

const Stats: React.FC = () => {
  return (
    <section className='py-16 bg-secondary text-white'>
      <div className='container mx-auto px-4'>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6'>
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className='text-center p-6 bg-white/10 rounded-lg backdrop-blur-sm'>
                <h3 className='text-4xl md:text-5xl font-bold text-primary mb-2'>
                  {stat.value}
                </h3>
                <p className='text-gray-300'>{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
