'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal, Eyebrow } from '@/components/motion/reveal'
import { products } from '@/content/home'

export function ProductsSection() {
  return (
    <section className="section products-section" id="work" data-section-name="Products" aria-labelledby="products-title">
      <div className="container">
        <div className="section-heading section-heading--split"><div><Eyebrow>What we&apos;re building</Eyebrow><h2 id="products-title">Tools for work<br /><em>that matters.</em></h2></div><div className="section-heading-aside"><p>Original product concepts from Koben Labs. Names and descriptions are placeholders, ready to evolve with the work.</p><Link className="text-link" href="/work">Explore the portfolio <ArrowUpRight size={15} /></Link></div></div>
        <div className="product-grid">
          {products.map((product, index) => (
            <Reveal key={product.name} delay={index * 0.06}>
              <Link className={`product-card product-card--${product.tone}`} href="/work">
                <div className="product-cover" aria-hidden="true"><div className="product-cover-orb" /><div className="product-cover-lines"><i /><i /><i /><i /></div><span className="product-cover-mark"><i /><i /><i /></span><span className="product-cover-index">0{index + 1}</span></div>
                <div className="product-info"><div><span className="product-category">{product.category}</span><h3>{product.name}</h3><p>{product.text}</p></div><span className="product-arrow"><ArrowUpRight size={17} /></span></div>
              </Link>
            </Reveal>
          ))}
        </div>
        <Link className="button button--outline products-link" href="/work">View portfolio <ArrowUpRight size={16} /></Link>
      </div>
    </section>
  )
}
