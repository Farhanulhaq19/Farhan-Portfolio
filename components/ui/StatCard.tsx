import React from 'react'
import { StatItem } from '@/types'

interface StatCardProps {
  stat: StatItem
}

const StatCard: React.FC<StatCardProps> = ({ stat }) => {
  return (
    <div className='text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300'>
      <h3 className='text-4xl md:text-5xl font-bold text-primary mb-2'>
        {stat.value}
      </h3>
      <p className='text-gray-600 text-lg'>{stat.label}</p>
    </div>
  )
}

export default StatCard
