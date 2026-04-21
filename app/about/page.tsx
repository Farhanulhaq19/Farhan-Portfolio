import About from '@/components/sections/About'
import Stats from '@/components/sections/Stats'
import Education from '@/components/sections/Education'
import BackButton from '@/components/ui/BackButton'

export default function AboutPage() {
  return (
    <div className='pt-20'>
      <BackButton />
      <About />
      <Stats />
      <Education />
    </div>
  )
}
