'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { FaArrowLeft } from 'react-icons/fa'

const BackButton: React.FC = () => {
  const router = useRouter()

  return (
    <button
      onClick={() => router.back()}
      className='fixed top-24 left-4 z-40 flex items-center gap-2 bg-white/90 backdrop-blur-sm text-gray-700 hover:text-primary px-4 py-2 rounded-lg shadow-md transition-all duration-300 hover:shadow-lg border border-gray-200'
    >
      <FaArrowLeft size={14} />
      <span className='font-medium'>Back</span>
    </button>
  )
}

export default BackButton
