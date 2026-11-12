import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Eyebrow, Reveal } from '@/components/motion/reveal'
import { ContactButton } from '@/components/site/site-shell'
import { expertise, products } from '@/content/home'
import { insights } from '@/content/insights'

function PageHero({ label, title, description }: { label: string; title: string; description: string }) {
  return <section className="page-hero"><div className="container"><Eyebrow>{label}</Eyebrow><h1>{title}</h1><p>{description}</p></div></section>
}

export function AboutPage() {
  return <main><PageHero label="About Koben Labs" title="Good technology should feel human." description="We bring clear thinking and careful building to AI and automation — helping teams make progress without losing sight of the people doing the work." />
    <section className="section about-story"><div className="container about-story-grid"><div><Eyebrow>Our point of view</Eyebrow><h2>Useful beats<br /><em>impressive.</em></h2></div><div><p className="body-large">The best systems make complicated work feel a little more possible. That takes thoughtful questions, practical design, and a willingness to keep learning after launch.</p><p>We partner with organizations to connect their existing tools, shape responsible AI workflows, and build products that make a visible difference in day-to-day work.</p><p className="about-location"><span className="location-dot" /> <strong>Location:</strong> Remote · Fully distributed and collaborating globally.</p><Link className="text-link" href="/services">See how we work <ArrowRight size={16} /></Link></div></div></section>
    <section className="section values-section"><div className="container"><div className="section-heading"><Eyebrow>What we value</Eyebrow><h2>Principles that<br /><em>travel with us.</em></h2></div><div className="value-grid">{['Clarity over theater', 'People in the loop', 'Progress you can explain'].map((value, index) => <Reveal key={value} delay={index * 0.07}><article className="value-card"><span>0{index + 1}</span><h3>{value}</h3><p>{['Make the hard thing understandable before making it bigger.', 'Build with the people who will use and support the system.', 'Choose measurable steps and honest signals over big promises.'][index]}</p></article></Reveal>)}</div></div></section>
    <section className="section team-section" id="culture"><div className="container"><div className="section-heading section-heading--split"><div><Eyebrow>People & culture</Eyebrow><h2>Curious by<br /><em>design.</em></h2></div><p>Team profiles and culture imagery will be added here when approved. No placeholder people or client identities are represented as real.</p></div><div className="team-placeholder-grid">{['Team profile placeholder', 'Team profile placeholder', 'Team profile placeholder'].map((item, index) => <div className="team-placeholder" key={index}><span>Profile 0{index + 1}</span><strong>{item}</strong></div>)}</div></div></section>
  </main>
}

export function ServicesPage() {
  return <main><PageHero label="Services" title="The right work, done with care." description="From a first strategic question to a platform your teams can rely on, we help make responsible AI practical." />
    <section className="section"><div className="container"><div className="service-grid">{expertise.map((item, index) => <article className="service-card" key={item}><span className="mono-label">0{index + 1} / SERVICES</span><h2>{item}</h2><p>{['Align the work, ownership, and delivery rhythm around outcomes that matter.', 'Design clear, traceable workflows that help teams work with confidence.', 'Connect systems and data around the needs of a specific operating context.', 'Build useful AI experiences with human judgment and practical controls.'][index]}</p><Link className="text-link" href="/work">Explore related work <ArrowUpRight size={15} /></Link></article>)}</div></div></section>
    <section className="section services-approach"><div className="container"><Eyebrow>Ways to work together</Eyebrow><h2>Start focused.<br /><em>Stay thoughtful.</em></h2><div className="approach-steps">{['Learn the landscape', 'Set the guardrails', 'Build with the team', 'Improve in the open'].map((item, index) => <p key={item}><span>0{index + 1}</span>{item}</p>)}</div><ContactButton className="button button--primary">Talk through a challenge <ArrowUpRight size={16} /></ContactButton></div></section>
  </main>
}

export function WorkPage() {
  return <main><PageHero label="Selected work" title="Ideas made useful." description="A growing portfolio of product concepts designed to bring more clarity to complex work. Product names and descriptions are placeholders." />
    <section className="section"><div className="container"><div className="work-grid">{products.map((product, index) => <Link key={product.name} className={`product-card product-card--${product.tone}`} href={`/work/${product.name.toLowerCase().replaceAll(' ', '-')}`}><div className="product-cover" aria-hidden="true"><div className="product-cover-orb" /><div className="product-cover-lines"><i /><i /><i /><i /></div><span className="product-cover-mark"><i /><i /><i /></span><span className="product-cover-index">0{index + 1}</span></div><div className="product-info"><div><span className="product-category">{product.category}</span><h3>{product.name}</h3><p>{product.text}</p></div><span className="product-arrow"><ArrowUpRight size={17} /></span></div></Link>)}</div></div></section>
  </main>
}

export function WorkDetailPage({ slug }: { slug: string }) {
  const product = products.find((item) => item.name.toLowerCase().replaceAll(' ', '-') === slug)
  if (!product) return null
  return <main><PageHero label={`${product.category} / Product concept`} title={product.name} description={product.text} /><section className="section"><div className="container detail-layout"><div className={`detail-art product-card--${product.tone}`}><span className="detail-art-tag">CONCEPT / 0{products.indexOf(product) + 1}</span><div className="detail-mark"><i /><i /><i /></div></div><div><Eyebrow>Designed to make work clearer</Eyebrow><h2>A useful starting point,<br /><em>not a finished promise.</em></h2><p>This product concept is a placeholder for future case-study details. Replace it with approved goals, approach, and evidence when the work is ready to share.</p><ContactButton className="button button--primary">Ask us about the work <ArrowUpRight size={16} /></ContactButton></div></div></section></main>
}

export function BlogPage() {
  return <main><PageHero label="Ideas from Koben Labs" title="Notes for the next layer." description="Practical thinking on AI, automation, governance, and the human work around them. These editorial concepts are placeholders." />
    <section className="section"><div className="container"><div className="insight-grid">{insights.map((post, index) => <Link href={`/blog/${post.slug}`} className="insight-card" key={post.slug}><div className={`insight-art insight-art--${index}`} aria-hidden="true"><span>FIELD NOTE / 0{index + 1}</span><i /></div><span className="product-category">{post.category} · Editorial placeholder</span><h2>{post.title}</h2><p>{post.summary}</p><span className="text-link">Read the note <ArrowRight size={15} /></span></Link>)}</div></div></section>
  </main>
}

export function BlogDetailPage({ slug }: { slug: string }) {
  const post = insights.find((item) => item.slug === slug)
  if (!post) return null
  return <main><article><PageHero label={`${post.category} / Editorial placeholder`} title={post.title} description={post.summary} /><div className="container article-layout"><p className="article-status">Draft concept — replace with approved editorial before publication.</p><h2>A better first question</h2><p>Before choosing a tool, get close to the work. What takes more effort than it should? Where does context get lost? Who needs to make the final call?</p><p>Questions like these make it easier to design a system around the real task, with the right people involved at the right moments. That is a more useful starting point than technology for its own sake.</p><h2>Build confidence in layers</h2><p>Start with one bounded workflow. Make its inputs, outputs, and review points visible. Learn from the people using it, then adjust the design before expanding the footprint.</p><Link className="text-link" href="/blog">Back to ideas <ArrowRight size={15} /></Link></div></article></main>
}

export function CareersPage() {
  return <main><PageHero label="Careers" title="Bring your good questions." description="We believe the best systems come from generous, curious teams. This page will list open roles once they are confirmed." /><section className="section"><div className="container careers-panel"><span className="mono-label">OPEN ROLES / 00 · LOCATION: REMOTE</span><h2>No open roles<br /><em>just yet.</em></h2><p>There are no confirmed openings at this time. We are a fully remote team. If you would like to introduce yourself, share a little about the work you care about.</p><ContactButton className="button button--primary">Say hello <ArrowUpRight size={16} /></ContactButton></div></section></main>
}

export function PricingPage() {
  const tiers = ['Discovery sprint', 'Build partnership', 'Scale & stewardship']
  return <main><PageHero label="Ways to engage" title="A clear scope before a big promise." description="Every engagement is shaped around the work, the team, and the level of support needed. The outline below is a placeholder, not a rate card." /><section className="section"><div className="container pricing-grid">{tiers.map((tier, index) => <article className="pricing-card" key={tier}><span className="mono-label">OPTION 0{index + 1}</span><h2>{tier}</h2><p>{['Align on an opportunity, risks, and a practical next step.', 'Design and build a focused workflow or product with your team.', 'Support adoption, oversight, and thoughtful iteration over time.'][index]}</p><p className="pricing-note">Scope and commercial terms to be confirmed.</p><ContactButton className="text-link">Discuss this approach <ArrowRight size={15} /></ContactButton></article>)}</div></section></main>
}

export function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const title = kind === 'privacy' ? 'Privacy, with care.' : 'Clear terms for working together.'
  return <main><PageHero label={`Legal / ${kind}`} title={title} description="This page is a placeholder and should be reviewed and replaced with approved legal language before the site is published." /><section className="section"><div className="container legal-copy"><p className="legal-banner"><Check size={17} /> Legal copy placeholder — not legal advice and not a final policy.</p><h2>{kind === 'privacy' ? 'Information you share' : 'Using this site'}</h2><p>{kind === 'privacy' ? 'The contact form is a prototype. Do not submit sensitive personal or business information. A final privacy notice should explain what information is collected, why it is used, how long it is retained, and how to make a request.' : 'These terms are a draft placeholder. Before launch, approved terms should describe permitted use, intellectual property, disclaimers, and applicable law.'}</p><h2>Questions</h2><p>Contact <a href="mailto:hello@kobenlab.example">hello@kobenlab.example</a> for a general inquiry.</p></div></section></main>
}
