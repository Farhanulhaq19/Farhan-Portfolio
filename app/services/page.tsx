import Services from '@/components/sections/Services'
import DownloadCV from '@/components/sections/DownloadCV'
import BackButton from '@/components/ui/BackButton'

export default function ServicesPage() {
  return (
    <div className='pt-20'>
      <BackButton />
      <Services />
      <DownloadCV />
    </div>
  )
}
