import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Eyebrow, Reveal } from '@/components/motion/reveal'
import { expertise } from '@/content/home'

export function ExpertiseSection() {
  return (
    <section className="section expertise-section" id="expertise" data-section-name="Expertise" aria-labelledby="expertise-title">
      <div className="container expertise-layout">
        <div className="expertise-intro"><Reveal><Eyebrow>Our expertise</Eyebrow><h2 id="expertise-title">From strategy<br />to <em>ship.</em></h2><p>Consulting and platforms engineered for the outcomes that matter.</p></Reveal></div>
        <div className="expertise-list" role="list">
          {expertise.map((item, index) => <Reveal key={item} delay={index * 0.04}><Link className="expertise-row" href="/services"><span className="expertise-number">0{index + 1}</span><span>{item}</span><span className="expertise-arrow"><ArrowUpRight size={18} /></span></Link></Reveal>)}
        </div>
      </div>
    </section>
  )
}
