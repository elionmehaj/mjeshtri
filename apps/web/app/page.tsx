import { HeroSection } from '@/components/home/HeroSection'
import { CategoriesSection } from '@/components/home/CategoriesSection'
import { HowItWorksSection } from '@/components/home/HowItWorksSection'
import { FeaturedCraftsmen } from '@/components/home/FeaturedCraftsmen'
import { StatsSection } from '@/components/home/StatsSection'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'
import { TrustSection } from '@/components/home/TrustSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mjeshtri — Find Expert Craftsmen Near You',
  description:
    'Book verified plumbers, electricians, carpenters and 50+ other craftsmen. Transparent pricing, real reviews, fast booking.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <CategoriesSection />
      <HowItWorksSection />
      <FeaturedCraftsmen />
      <TrustSection />
      <TestimonialsSection />
    </>
  )
}
