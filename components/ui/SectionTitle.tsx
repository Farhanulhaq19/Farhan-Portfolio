import React from 'react'

interface SectionTitleProps {
  title: string
  subtitle?: string
  centered?: boolean
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, centered = true }) => {
  return (
    <div className={centered ? 'text-center mb-12' : 'mb-8'}>
      <h2 className='text-4xl md:text-5xl font-bold text-secondary mb-4'>
        {title}
      </h2>
      {subtitle && (
        <p className='text-gray-600 text-lg max-w-2xl mx-auto'>
          {subtitle}
        </p>
      )}
      <div className='w-24 h-1 bg-primary mx-auto mt-4'></div>
    </div>
  )
}

export default SectionTitle
