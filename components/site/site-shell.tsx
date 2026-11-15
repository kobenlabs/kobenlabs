'use client'

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { LayerStack } from '@/components/brand/layer-stack'
import { ContactDialog } from '@/components/site/contact-dialog'
import { navLinks } from '@/content/home'
import { kobenLogoUrl } from '@/lib/brand'

type ContactContextValue = { openContact: () => void }
const ContactContext = createContext<ContactContextValue | null>(null)

export function useContact() {
  const context = useContext(ContactContext)
  if (!context) throw new Error('useContact must be used within SiteShell')
  return context
}

export function ContactButton({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { openContact } = useContact()
  return <button type="button" className={className} onClick={openContact}>{children}</button>
}

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [contactOpen, setContactOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastScroll = useRef(0)
  const previousFocus = useRef<HTMLElement | null>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const menuToggleRef = useRef<HTMLButtonElement>(null)

  const openContact = () => {
    previousFocus.current = menuOpen ? menuToggleRef.current : document.activeElement as HTMLElement
    setMenuOpen(false)
    setContactOpen(true)
  }

  useEffect(() => {
    if (menuOpen || contactOpen) {
      document.body.classList.add('scroll-locked')
      document.documentElement.classList.add('scroll-locked')
    } else {
      document.body.classList.remove('scroll-locked')
      document.documentElement.classList.remove('scroll-locked')
    }
    return () => {
      document.body.classList.remove('scroll-locked')
      document.documentElement.classList.remove('scroll-locked')
    }
  }, [menuOpen, contactOpen])

  useEffect(() => {
    if (!menuOpen) return
    document.querySelector<HTMLElement>('#mobile-navigation a')?.focus()
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [menuOpen])

  useEffect(() => {
    const update = () => {
      if (menuOpen) return
      const current = window.scrollY
      setScrolled(current > 18)
      setHidden(current > 180 && current > lastScroll.current + 6)
      if (current < 90 || current < lastScroll.current - 6) setHidden(false)
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
      progressRef.current?.style.setProperty('--scroll-progress', String(scrollableHeight > 0 ? current / scrollableHeight : 0))
      lastScroll.current = current
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [menuOpen])

  useEffect(() => {
    if (!contactOpen && previousFocus.current) {
      previousFocus.current.focus()
      previousFocus.current = null
    }
  }, [contactOpen])

  return (
    <ContactContext.Provider value={{ openContact }}>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''} ${hidden ? 'site-header--hidden' : ''}`}>
        <div className="nav-shell">
          <Link className="brand-lockup" href="/" aria-label="Koben Labs home" onClick={() => setMenuOpen(false)}>
            <Image src={kobenLogoUrl} alt="" width={38} height={38} unoptimized priority className="brand-logo" />
            <span>Koben <b>Labs</b></span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          </nav>
          <button className="nav-cta" type="button" onClick={openContact}>Get in touch <ArrowUpRight size={15} /></button>
          <button ref={menuToggleRef} className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        <div id="mobile-navigation" className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`} aria-hidden={!menuOpen} data-lenis-prevent>
          <div className="mobile-menu-top">
            <Link className="brand-lockup" href="/" aria-label="Koben Labs home" onClick={() => setMenuOpen(false)}>
              <Image src={kobenLogoUrl} alt="Koben Labs" width={38} height={38} unoptimized className="brand-logo" />
              <span>Koben <b>Labs</b></span>
            </Link>
            <button
              type="button"
              className="mobile-menu-exit-btn"
              aria-label="Exit menu"
              onClick={() => setMenuOpen(false)}
            >
              <span>Exit</span>
              <X size={18} />
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="mobile-menu-nav">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={menuOpen ? 0 : -1}
                style={{ transitionDelay: `${index * 50}ms` }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
                <ArrowUpRight size={20} />
              </Link>
            ))}
          </nav>
          <div className="mobile-menu-cta-wrap">
            <button
              type="button"
              className="mobile-menu-cta-btn"
              tabIndex={menuOpen ? 0 : -1}
              onClick={openContact}
            >
              <span>Get in touch</span>
              <ArrowUpRight size={19} />
            </button>
          </div>
          <div className="mobile-menu-footer">
            <p>Thoughtful enterprise AI and automation, built around people.</p>
            <p className="mobile-menu-location"><span className="location-dot" /> Location: Remote</p>
          </div>
        </div>
      </header>
      {children}
      {pathname !== '/' && <SiteFooter />}
      <ContactDialog open={contactOpen} onClose={() => setContactOpen(false)} />
    </ContactContext.Provider>
  )
}

export function SiteFooter({ embedded = false }: { embedded?: boolean }) {
  const { openContact } = useContact()
  const [copied, setCopied] = useState(false)
  const [cookieToast, setCookieToast] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@kobenlabs.io')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = 'mailto:hello@kobenlabs.io'
    }
  }

  const handleCookieClick = () => {
    setCookieToast(true)
    window.setTimeout(() => setCookieToast(false), 3000)
  }

  return (
    <footer className={`site-footer ${embedded ? 'site-footer--embedded' : ''}`}>
      <div className={`footer-inner container ${embedded ? 'footer-inner--embedded' : ''}`}>
        <div className="footer-top">
          <div className="footer-brand-copy">
            <Link className="footer-brand-lockup" href="/" aria-label="Koben Labs home">
              <Image src={kobenLogoUrl} alt="" width={42} height={42} unoptimized className="footer-brand-image" />
              <span>Koben Labs</span>
            </Link>
            <div className="footer-brand-meta">
              <p className="footer-tagline">Thoughtful systems. Better work.</p>
              <p className="footer-location"><span className="location-dot" /> Location: Remote</p>
            </div>
          </div>
          <button className="footer-contact" type="button" onClick={openContact}>Have a good question?<span>Get in touch <ArrowUpRight size={18} /></span></button>
        </div>

        {/* Ending of the footer (Navigation Columns & Official Info) */}
        <div className="footer-nav-grid">
          <div className="footer-nav-col footer-nav-col--left">
            <div className="footer-nav-group">
              <h4 className="footer-nav-title">Pages</h4>
              <ul className="footer-nav-list">
                <li><Link href="/about">About</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/work">Work</Link></li>
                <li><Link href="/blog">Blog</Link></li>
                <li><Link href="/careers">Careers</Link></li>
                <li><Link href="/pricing">Pricing</Link></li>
              </ul>
            </div>

            <div className="footer-nav-group footer-nav-group--official">
              <h4 className="footer-nav-title">Official</h4>
              <ul className="footer-nav-list">
                <li><a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                <li className="footer-nav-static">Founded 2025</li>
                <li className="footer-nav-static">Fully remote, worldwide</li>
              </ul>
            </div>
          </div>

          <div className="footer-nav-col footer-nav-col--right">
            <div className="footer-nav-group">
              <h4 className="footer-nav-title">Contact</h4>
              <ul className="footer-nav-list">
                <li><button type="button" className="footer-text-btn" onClick={openContact}>Get In Touch</button></li>
                <li>
                  <button type="button" className="footer-text-btn" onClick={copyEmail}>
                    {copied ? 'Email copied' : 'hello@kobenlabs.io'}
                  </button>
                </li>
                <li><Link href="/">kobenlabs.io</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom-meta">
          <p className="footer-copyright">© {new Date().getFullYear()} Koben Labs - All rights reserved</p>
          <div className="footer-legal-row">
            <Link href="/legal/terms">Terms &amp; Conditions</Link>
            <Link href="/legal/privacy">Privacy Policy</Link>
            <button type="button" className="footer-cookie-btn" onClick={handleCookieClick}>
              {cookieToast ? 'Essential cookies active' : 'Cookie Settings'}
            </button>
          </div>
          <p className="footer-tag-outcome">Built for outcomes</p>
        </div>
      </div>
    </footer>
  )
}
