import React from 'react'
import Link from 'next/link'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaGlobe } from 'react-icons/fa'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className='bg-secondary text-white'>
      <div className='container mx-auto px-4 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
          <div>
            <h3 className='text-2xl font-bold mb-4'>
              <span className='text-primary'>Farhan</span> Ul Haq
            </h3>
            <p className='text-gray-400'>
              Software Engineer | BSSE Student at Riphah International University
            </p>
            <div className='flex space-x-4 mt-6'>
              <a href='https://github.com/Farhanulhaq19' target='_blank' className='w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors'>
                <FaGithub className='text-white' />
              </a>
              <a href='https://www.linkedin.com/in/farhan-ul-haq-89b867366/' target='_blank' className='w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors'>
                <FaLinkedin className='text-white' />
              </a>
              <a href='https://farhan-portfolio-three-theta.vercel.app/' target='_blank' className='w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors'>
                <FaGlobe className='text-white' />
              </a>
            </div>
          </div>

          <div>
            <h4 className='text-lg font-semibold mb-4'>Quick Links</h4>
            <ul className='space-y-2'>
              {['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href={item === 'Home' ? '/' : '/' + item.toLowerCase()} className='text-gray-400 hover:text-primary transition-colors'>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className='text-lg font-semibold mb-4'>Skills</h4>
            <ul className='space-y-2'>
              {['Flutter/Dart', 'React/TypeScript', 'C++/Python', 'HTML/CSS/JS', 'Firebase/SQL', 'Data Structures'].map((item) => (
                <li key={item} className='text-gray-400'>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className='text-lg font-semibold mb-4'>Contact Info</h4>
            <ul className='space-y-2 text-gray-400'>
              <li className='flex items-center gap-2'>
                <FaPhone className='text-primary' /> 0332-1931887
              </li>
              <li className='flex items-center gap-2'>
                <FaEnvelope className='text-primary' /> Farhanulhaq019@gmail.com
              </li>
              <li>Islamabad, Pakistan</li>
            </ul>
          </div>
        </div>

        <div className='border-t border-white/10 mt-8 pt-8 text-center text-gray-400'>
          <p>© {currentYear} Farhan Ul Haq. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
