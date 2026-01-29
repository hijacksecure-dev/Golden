import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { Gallery } from '@/components/Gallery'
import { ServiceGrid } from '@/components/ServiceGrid'
import { AboutSection } from '@/components/AboutSection'
import { ContactBar } from '@/components/ContactBar'
import { MobileContactActions } from '@/components/MobileContactActions'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      
      <main>
        <Hero />
        <Gallery />
        <ServiceGrid />
        <AboutSection />
        <ContactBar />
      </main>
      
      <Footer />
      
      {/* Mobile-only sticky action bar */}
      <MobileContactActions />
    </>
  )
}
