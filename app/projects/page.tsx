import Projects from '@/components/sections/Projects'
import Stats from '@/components/sections/Stats'
import BackButton from '@/components/ui/BackButton'

export default function ProjectsPage() {
  return (
    <div className='pt-20'>
      <BackButton />
      <Projects />
      <Stats />
    </div>
  )
}
