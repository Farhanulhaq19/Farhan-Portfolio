'use client'

import React from 'react'
import SectionTitle from '@/components/ui/SectionTitle'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { blogPosts } from '@/lib/data/blog'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaCalendar, FaClock, FaArrowRight } from 'react-icons/fa'

export default function BlogPage() {
  return (
    <div className='pt-20 pb-20 bg-gray-50'>
      <div className='container mx-auto px-4'>
        <SectionTitle 
          title='Our Blog' 
          subtitle='Insights, tutorials, and thoughts on web design and development'
        />
        
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className='h-full flex flex-col hover:shadow-2xl transition-all duration-300'>
                <div className='relative h-48 mb-4 rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 to-secondary/20'>
                  <div className='absolute inset-0 flex items-center justify-center'>
                    <span className='text-6xl'>??</span>
                  </div>
                </div>
                
                <div className='flex items-center gap-4 mb-3 text-sm text-gray-500'>
                  <div className='flex items-center gap-1'>
                    <FaCalendar className='text-primary' />
                    <span>{post.date}</span>
                  </div>
                  <div className='flex items-center gap-1'>
                    <FaClock className='text-primary' />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                
                <h3 className='text-xl font-bold text-secondary mb-3 hover:text-primary transition-colors'>
                  <Link href={/blog/}>
                    {post.title}
                  </Link>
                </h3>
                
                <p className='text-gray-600 mb-4 flex-grow'>
                  {post.excerpt}
                </p>
                
                <Link 
                  href={/blog/}
                  className='inline-flex items-center text-primary font-semibold hover:gap-2 transition-all duration-300'
                >
                  Read More
                  <FaArrowRight className='ml-2 text-sm' />
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>
        
        <div className='text-center mt-12'>
          <Button variant='outline' size='lg'>
            Load More Posts
          </Button>
        </div>
      </div>
    </div>
  )
}
