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
import { siteConfig } from '@/lib/site'

export default function HomePage() {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Koben Labs',
    url: siteConfig.url,
    logo: `${siteConfig.url}/koben-logo.png`,
    description: siteConfig.description,
    sameAs: [
      siteConfig.links.linkedin,
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Remote',
    },
  }

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Koben Labs',
    url: siteConfig.url,
    description: siteConfig.description,
  }

  return (
    <main className="home-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([organization, website]) }} />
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
