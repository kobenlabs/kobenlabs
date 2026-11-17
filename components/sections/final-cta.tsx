import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ContactButton, SiteFooter } from '@/components/site/site-shell'
import { Eyebrow, Reveal } from '@/components/motion/reveal'
import { kobenLogoUrl } from '@/lib/brand'

const focusNotes = [
  { value: 'AI', label: 'Automation-first' },
  { value: 'B2B', label: 'Enterprise focus' },
  { value: '5', label: 'Product concepts' },
]

export function FinalCTA() {
  return (
    <section className="final-cta" id="contact" data-section-name="Contact" aria-labelledby="final-cta-title">
      <div className="cta-aurora cta-aurora--one" aria-hidden="true" /><div className="cta-aurora cta-aurora--two" aria-hidden="true" />
      <div className="container cta-container">
        <Reveal><div className="cta-copy"><Eyebrow>Ready when you are</Eyebrow><h2 id="final-cta-title">Scale what<br /><em>matters.</em></h2><p>Start with the opportunity in front of you. We&apos;ll help you find a thoughtful way forward.</p><div className="cta-actions"><ContactButton className="button button--light">Get in touch <ArrowUpRight size={16} /></ContactButton><Link className="button button--ghost" href="/work">View products <ArrowRight size={16} /></Link></div></div></Reveal>
        <div className="cta-side">
          <Image src={kobenLogoUrl} alt="Koben Labs logo" width={200} height={200} unoptimized priority className="cta-brand-logo" />
          <p>Thoughtful systems. Better work.<br />Location: Worldwide</p>
        </div>
        <div className="cta-stats">{focusNotes.map((note) => <div key={note.value}><span>{note.value}</span><p>{note.label}</p></div>)}</div>
      </div>
      <SiteFooter embedded />
    </section>
  )
}
