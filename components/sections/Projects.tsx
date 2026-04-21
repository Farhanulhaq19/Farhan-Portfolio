'use client'

import React, { useState } from 'react'
import SectionTitle from '@/components/ui/SectionTitle'
import Button from '@/components/ui/Button'
import { projects } from '@/lib/data/projects'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const Projects: React.FC = () => {
  const [filter, setFilter] = useState('All')
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))]
  
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter)

  return (
    <section id='projects' className='py-20 bg-gray-50'>
      <div className='container mx-auto px-4'>
        <SectionTitle 
          title='My Projects' 
          subtitle='Check out some of my recent work'
        />
        
        <div className='flex flex-wrap justify-center gap-4 mb-12'>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={'px-6 py-2 rounded-full transition-all duration-300 ' + (filter === category ? 'bg-primary text-white' : 'bg-white text-gray-700 hover:bg-primary/10')}
            >
              {category}
            </button>
          ))}
        </div>
        
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className='bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100'
            >
              <div className='mb-4'>
                <span className='text-sm text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full'>
                  {project.category}
                </span>
              </div>
              
              <h3 className='text-xl font-bold text-secondary mb-3'>
                {project.title}
              </h3>
              
              <p className='text-gray-600 mb-4 text-sm leading-relaxed'>
                {project.description}
              </p>
              
              <div className='flex flex-wrap gap-2 mb-4'>
                {project.technologies.map((tech, i) => (
                  <span key={i} className='px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full'>
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className='flex gap-3 pt-2 border-t border-gray-100'>
                {project.link && (
                  <a 
                    href={project.link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center gap-2 text-white bg-gray-800 hover:bg-gray-900 px-4 py-2 rounded-lg text-sm transition-colors'
                  >
                    <FaGithub />
                    GitHub
                  </a>
                )}
                {project.link && (
                  <a 
                    href={project.link}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='flex items-center gap-2 text-primary border border-primary hover:bg-primary hover:text-white px-4 py-2 rounded-lg text-sm transition-colors'
                  >
                    <FaExternalLinkAlt size={12} />
                    View
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
