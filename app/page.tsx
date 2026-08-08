import { Hero } from '@/components/hero/Hero'
import { Introduction } from '@/components/sections/Introduction'
import { SignatureExperience } from '@/components/sections/SignatureExperience'
import { SignatureDishes } from '@/components/sections/SignatureDishes'
import { InteractiveMenu } from '@/components/sections/InteractiveMenu'
import { ChefSpread } from '@/components/sections/ChefSpread'
import { BehindTheKitchen } from '@/components/sections/BehindTheKitchen'
import { Ingredients } from '@/components/sections/Ingredients'
import { Gallery } from '@/components/sections/Gallery'
import { DiningExperiences } from '@/components/sections/DiningExperiences'
import { Drinks } from '@/components/sections/Drinks'
import { Testimonials } from '@/components/sections/Testimonials'
import { Awards } from '@/components/sections/Awards'
import { ReservationCta } from '@/components/sections/ReservationCta'
import { Location } from '@/components/sections/Location'
import { SocialGallery } from '@/components/sections/SocialGallery'
import { FinalCta } from '@/components/sections/FinalCta'
import { Footer } from '@/components/footer/Footer'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <SignatureExperience />
      <SignatureDishes />
      <InteractiveMenu />
      <ChefSpread />
      <BehindTheKitchen />
      <Ingredients />
      <Gallery />
      <DiningExperiences />
      <Drinks />
      <Testimonials />
      <Awards />
      <ReservationCta />
      <Location />
      <SocialGallery />
      <FinalCta />
      <Footer />
    </>
  )
}
