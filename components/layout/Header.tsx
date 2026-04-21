'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import { FaBars, FaTimes, FaDownload } from 'react-icons/fa'

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Skills', href: '/services' },
    { name: 'Projects', href: '/projects' },
    { name: 'Education', href: '/education' },
    { name: 'Contact', href: '/contact' },
  ]

  const handleDownloadCV = () => {
    const link = document.createElement('a')
    link.href = '/cv/Farhan-Ul-Haq_CV.pdf'
    link.download = 'Farhan-Ul-Haq_CV.pdf'
    link.click()
  }

  const headerClass = isScrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
  const textClass = isScrolled ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-primary'

  return (
    <header className={'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ' + headerClass}>
      <div className='container mx-auto px-4'>
        <div className='flex items-center justify-between'>
          <Link href='/' className='text-2xl font-bold'>
            <span className='text-primary'>Farhan</span>
            <span className={isScrolled ? 'text-secondary' : 'text-white'}> Ul Haq</span>
          </Link>

          <nav className='hidden lg:flex items-center space-x-8'>
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={'font-medium transition-colors duration-300 ' + textClass}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className='hidden lg:block'>
            <Button 
              variant={isScrolled ? 'primary' : 'outline'} 
              size='sm'
              onClick={handleDownloadCV}
            >
              <FaDownload className='mr-2' />
              Download CV
            </Button>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className='lg:hidden'>
            {isOpen ? (
              <FaTimes className={isScrolled ? 'text-secondary text-2xl' : 'text-white text-2xl'} />
            ) : (
              <FaBars className={isScrolled ? 'text-secondary text-2xl' : 'text-white text-2xl'} />
            )}
          </button>
        </div>

        {isOpen && (
          <div className='lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg py-4'>
            <nav className='flex flex-col space-y-4 px-4'>
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className='text-gray-700 hover:text-primary font-medium py-2'
                >
                  {item.name}
                </Link>
              ))}
              <Button variant='primary' size='sm' onClick={handleDownloadCV} className='w-full'>
                <FaDownload className='mr-2' />
                Download CV
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
