'use client'

import React, { useState } from 'react'
import SectionTitle from '@/components/ui/SectionTitle'
import Button from '@/components/ui/Button'
import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin, FaGlobe } from 'react-icons/fa'

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Create email body with all form information
    const emailBody = `
Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}
    `.trim()
    
    // Create mailto link with subject and body
    const mailtoLink = `mailto:Farhanulhaq019@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(emailBody)}`
    
    // Open user's default email client
    window.location.href = mailtoLink
    
    // Optional: Show confirmation message
    alert('Your email client should open. If not, please email me directly at Farhanulhaq019@gmail.com')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id='contact' className='py-20 bg-white'>
      <div className='container mx-auto px-4'>
        <SectionTitle 
          title='Contact Me' 
          subtitle='Get in touch for internship opportunities or collaborations'
        />
        
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className='text-2xl font-bold text-secondary mb-6'>
              Let's Connect
            </h3>
            <p className='text-gray-600 mb-8'>
              I'm currently seeking internship opportunities in software development. 
              Feel free to reach out if you'd like to discuss potential collaborations 
              or have any questions!
            </p>
            
            <div className='space-y-6'>
              <div className='flex items-start gap-4'>
                <div className='w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0'>
                  <FaPhone className='text-xl text-primary' />
                </div>
                <div>
                  <p className='text-sm text-gray-500'>Phone</p>
                  <a href='tel:+923321931887' className='text-gray-700 font-medium hover:text-primary'>
                    0332-1931887
                  </a>
                </div>
              </div>
              
              <div className='flex items-start gap-4'>
                <div className='w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0'>
                  <FaEnvelope className='text-xl text-primary' />
                </div>
                <div>
                  <p className='text-sm text-gray-500'>Email</p>
                  <a href='mailto:Farhanulhaq019@gmail.com' className='text-gray-700 font-medium hover:text-primary'>
                    Farhanulhaq019@gmail.com
                  </a>
                </div>
              </div>
              
              <div className='flex items-start gap-4'>
                <div className='w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0'>
                  <FaMapMarkerAlt className='text-xl text-primary' />
                </div>
                <div>
                  <p className='text-sm text-gray-500'>Location</p>
                  <p className='text-gray-700 font-medium'>Islamabad, Pakistan</p>
                </div>
              </div>
            </div>
            
            <div className='mt-8'>
              <h4 className='text-lg font-semibold mb-4'>Find Me Online</h4>
              <div className='flex gap-4'>
                <a href='https://github.com/Farhanulhaq19' target='_blank' className='w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors'>
                  <FaGithub className='text-xl' />
                </a>
                <a href='https://www.linkedin.com/in/farhan-ul-haq-89b867366/' target='_blank' className='w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors'>
                  <FaLinkedin className='text-xl' />
                </a>
                <a href='https://farhan-portfolio-three-theta.vercel.app/' target='_blank' className='w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors'>
                  <FaGlobe className='text-xl' />
                </a>
              </div>
            </div>
            
            {/* Direct email button as fallback */}
            <div className='mt-6 p-4 bg-gray-50 rounded-lg'>
              <p className='text-sm text-gray-600 mb-2'>📧 Prefer to email directly?</p>
              <a 
                href='mailto:Farhanulhaq019@gmail.com' 
                className='text-primary font-medium hover:underline'
              >
                Click here to open your email app
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className='space-y-6'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <div>
                  <label className='block text-gray-700 mb-2'>Name *</label>
                  <input
                    type='text'
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary'
                    required
                    placeholder='John Doe'
                  />
                </div>
                <div>
                  <label className='block text-gray-700 mb-2'>Email *</label>
                  <input
                    type='email'
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary'
                    required
                    placeholder='john@example.com'
                  />
                </div>
              </div>
              
              <div>
                <label className='block text-gray-700 mb-2'>Subject *</label>
                <input
                  type='text'
                  name='subject'
                  value={formData.subject}
                  onChange={handleChange}
                  className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary'
                  required
                  placeholder='Internship Opportunity / Project Collaboration'
                />
              </div>
              
              <div>
                <label className='block text-gray-700 mb-2'>Message *</label>
                <textarea
                  name='message'
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary resize-none'
                  required
                  placeholder='Hi Farhan, I would like to discuss...'
                />
              </div>
              
              <Button type='submit' variant='primary' size='lg' className='w-full'>
                Send Message (Opens Email)
              </Button>
              
              <p className='text-xs text-gray-500 text-center mt-2'>
                This will open your default email client (Gmail, Outlook, etc.)
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
