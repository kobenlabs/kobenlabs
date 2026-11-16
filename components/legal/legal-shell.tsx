'use client'

import { useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check, Clock, FileText, Shield, ShieldCheck, Scale, ChevronDown, Sparkles } from 'lucide-react'
import { Eyebrow, Reveal } from '@/components/motion/reveal'
import { ContactButton } from '@/components/site/site-shell'

export type TOCItem = {
  id: string
  title: string
  number?: string
}

export type LegalShellProps = {
  kind: 'terms' | 'privacy'
  eyebrow: string
  title: ReactNode
  description: string
  lastUpdated: string
  effectiveDate: string
  readingTime: string
  toc: TOCItem[]
  summaryTitle: string
  summaryPoints: string[]
  crossLink: {
    label: string
    title: string
    description: string
    href: string
    linkText: string
  }
  children: ReactNode
}

export function LegalShell({
  kind,
  eyebrow,
  title,
  description,
  lastUpdated,
  effectiveDate,
  readingTime,
  toc,
  summaryTitle,
  summaryPoints,
  crossLink,
  children,
}: LegalShellProps) {
  const [activeId, setActiveId] = useState<string>(toc[0]?.id || '')
  const [mobileTocOpen, setMobileTocOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160
      for (let i = toc.length - 1; i >= 0; i--) {
        const item = toc[i]
        const element = document.getElementById(item.id)
        if (element && element.offsetTop <= scrollPosition) {
          setActiveId(item.id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [toc])

  const scrollToSection = (id: string) => {
    setMobileTocOpen(false)
    const element = document.getElementById(id)
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.pageYOffset - 110
      window.scrollTo({ top: topOffset, behavior: 'smooth' })
    }
  }

  return (
    <main className="legal-page-root">
      {/* Hero Section */}
      <section className="page-hero legal-hero">
        <div className="container">
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="legal-hero-title">{title}</h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="legal-hero-desc">{description}</p>
          </Reveal>

          {/* Meta Badges & Navigation Switcher */}
          <Reveal delay={0.18}>
            <div className="legal-hero-bar">
              <div className="legal-meta-tags">
                <span className="legal-tag">
                  <Clock size={13} className="text-koben-600" />
                  Last Updated: {lastUpdated}
                </span>
                <span className="legal-tag">
                  <ShieldCheck size={13} className="text-koben-600" />
                  Effective: {effectiveDate}
                </span>
                <span className="legal-tag legal-tag--highlight">
                  <Sparkles size={13} />
                  {readingTime}
                </span>
              </div>

              {/* Pill Switcher between Terms and Privacy */}
              <nav className="legal-nav-switcher" aria-label="Legal documents">
                <Link
                  href="/legal/terms"
                  className={`legal-switch-pill ${kind === 'terms' ? 'legal-switch-pill--active' : ''}`}
                  aria-current={kind === 'terms' ? 'page' : undefined}
                >
                  <Scale size={14} />
                  <span>Terms &amp; Conditions</span>
                </Link>
                <Link
                  href="/legal/privacy"
                  className={`legal-switch-pill ${kind === 'privacy' ? 'legal-switch-pill--active' : ''}`}
                  aria-current={kind === 'privacy' ? 'page' : undefined}
                >
                  <Shield size={14} />
                  <span>Privacy Policy</span>
                </Link>
              </nav>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main Document Layout */}
      <section className="section legal-body-section">
        <div className="container legal-layout-grid">
          {/* Sticky Desktop Sidebar / TOC */}
          <aside className="legal-sidebar">
            <div className="legal-sidebar-sticky">
              <div className="legal-sidebar-box">
                <div className="legal-sidebar-header">
                  <FileText size={15} />
                  <span>Document Contents</span>
                </div>
                <nav className="legal-toc" aria-label="Table of contents">
                  <ol>
                    {toc.map((item, index) => {
                      const isActive = activeId === item.id
                      const num = item.number || String(index + 1).padStart(2, '0')
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            className={`legal-toc-link ${isActive ? 'legal-toc-link--active' : ''}`}
                            onClick={() => scrollToSection(item.id)}
                            aria-current={isActive ? 'location' : undefined}
                          >
                            <span className="legal-toc-num">{num}</span>
                            <span className="legal-toc-text">{item.title}</span>
                          </button>
                        </li>
                      )
                    })}
                  </ol>
                </nav>
              </div>

              {/* Enterprise CTA Card in Sidebar */}
              <div className="legal-enterprise-card">
                <span className="legal-card-badge">ENTERPRISE ENGAGEMENTS</span>
                <h4>Need a custom MSA or DPA?</h4>
                <p>
                  We execute tailored Master Services Agreements, custom Service Level Agreements, and compliance-grade DPAs for our B2B partners.
                </p>
                <ContactButton className="button button--primary button--sm">
                  <span>Speak with our team</span>
                  <ArrowUpRight size={14} />
                </ContactButton>
              </div>
            </div>
          </aside>

          {/* Document Content Article */}
          <article className="legal-article">
            {/* Mobile Collapsible TOC Drawer */}
            <div className="legal-mobile-toc-wrapper">
              <button
                type="button"
                className="legal-mobile-toc-trigger"
                onClick={() => setMobileTocOpen((prev) => !prev)}
                aria-expanded={mobileTocOpen}
              >
                <span className="flex items-center gap-2">
                  <FileText size={16} />
                  <span>On this page: <strong>{toc.find((t) => t.id === activeId)?.title || 'Contents'}</strong></span>
                </span>
                <ChevronDown size={16} className={`transition-transform duration-200 ${mobileTocOpen ? 'rotate-180' : ''}`} />
              </button>
              {mobileTocOpen && (
                <div className="legal-mobile-toc-dropdown">
                  <ol>
                    {toc.map((item, index) => {
                      const isActive = activeId === item.id
                      const num = item.number || String(index + 1).padStart(2, '0')
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            className={`legal-mobile-toc-item ${isActive ? 'legal-mobile-toc-item--active' : ''}`}
                            onClick={() => scrollToSection(item.id)}
                          >
                            <span>{num}.</span>
                            <span>{item.title}</span>
                          </button>
                        </li>
                      )
                    })}
                  </ol>
                </div>
              )}
            </div>

            {/* Plain-English Executive Summary Callout */}
            <div className="legal-summary-callout">
              <div className="legal-summary-header">
                <span className="legal-summary-icon">
                  <Sparkles size={18} />
                </span>
                <div>
                  <h3 className="legal-summary-title">{summaryTitle}</h3>
                  <p className="legal-summary-subtitle">Plain-English summary for business partners and teams.</p>
                </div>
              </div>
              <ul className="legal-summary-list">
                {summaryPoints.map((point, idx) => (
                  <li key={idx}>
                    <Check size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Document Content Sections */}
            <div className="legal-sections-flow">
              {children}
            </div>

            {/* Cross-Link Card to Sister Policy */}
            <div className="legal-crosslink-card">
              <div className="legal-crosslink-body">
                <span className="mono-label">{crossLink.label}</span>
                <h3>{crossLink.title}</h3>
                <p>{crossLink.description}</p>
              </div>
              <Link href={crossLink.href} className="button button--outline">
                <span>{crossLink.linkText}</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* Final Contact & Questions Box */}
            <div className="legal-support-card">
              <div className="legal-support-copy">
                <h4>Questions or custom enterprise requirements?</h4>
                <p>
                  Our team is available to review contractual terms, coordinate custom data protection agreements, or answer compliance inquiries.
                </p>
              </div>
              <div className="legal-support-actions">
                <ContactButton className="button button--primary">
                  <span>Get in touch</span>
                  <ArrowUpRight size={15} />
                </ContactButton>
                <Link href="/" className="button button--ghost">
                  <span>Back to home</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  )
}
