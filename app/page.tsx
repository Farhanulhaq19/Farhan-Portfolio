import Hero from '@/components/sections/Hero'
import Stats from '@/components/sections/Stats'
import About from '@/components/sections/About'
import Services from '@/components/sections/Services'
import Projects from '@/components/sections/Projects'
import Education from '@/components/sections/Education'
import Hobbies from '@/components/sections/Hobbies'
import Contact from '@/components/sections/Contact'
import DownloadCV from '@/components/sections/DownloadCV'

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Services />
      <Projects />
      <Education />
      <Hobbies />
      <DownloadCV />
      <Contact />
    </>
  )
}
