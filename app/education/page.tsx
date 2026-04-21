import Education from '@/components/sections/Education'
import DownloadCV from '@/components/sections/DownloadCV'
import BackButton from '@/components/ui/BackButton'

export default function EducationPage() {
  return (
    <div className='pt-20'>
      <BackButton />
      <Education />
      <DownloadCV />
    </div>
  )
}
