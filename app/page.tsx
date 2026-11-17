import { Hero } from '@/components/sections/hero'
import { Ticker } from '@/components/sections/ticker'
import { IntroSection, PillarsSection } from '@/components/sections/intro-pillars'
import { PartnersSection } from '@/components/sections/partners'
import { ProductsSection } from '@/components/sections/products'
import { ExpertiseSection } from '@/components/sections/expertise'
import { ProcessSection } from '@/components/sections/process'
import { OutcomesSection, TestimonialsSection } from '@/components/sections/outcomes-culture'
import { FinalCTA } from '@/components/sections/final-cta'
import { MobileScrollToTop } from '@/components/site/mobile-scroll-to-top'

export default function HomePage() {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Koben Labs',
    url: 'https://kobenlab.example',
    description: 'Enterprise AI and automation, built thoughtfully.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Remote',
    },
  }

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <Hero />
      <Ticker />
      <IntroSection />
      <PillarsSection />
      <PartnersSection />
      <ProductsSection />
      <ExpertiseSection />
      <ProcessSection />
      <OutcomesSection />
      <TestimonialsSection />
      <FinalCTA />
      <MobileScrollToTop />
    </main>
  )
}
