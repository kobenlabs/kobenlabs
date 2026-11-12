'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'
import { ContactForm } from '@/components/site/contact-form'

export function ContactDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      setSent(false)
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className="contact-dialog contact-dialog--fullscreen"
      aria-labelledby="contact-title"
      onClose={onClose}
      data-lenis-prevent
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
    >
      <div className="dialog-inner">
        <button className="dialog-close" type="button" aria-label="Close contact form" onClick={onClose}><X size={19} /></button>
        {sent ? (
          <div className="contact-success" role="status">
            <span className="success-icon"><Check size={25} /></span>
            <p className="eyebrow">Message received</p>
            <h2 id="contact-title">Thanks for the thoughtful note.</h2>
            <p>We&apos;ll be in touch soon. Your next good idea can wait right here.</p>
            <button className="button button--dark" type="button" onClick={onClose}>Back to the site <ArrowRight size={16} /></button>
          </div>
        ) : (
          <>
            <p className="eyebrow"><span className="eyebrow-mark"><i /><i /><i /></span>Get in touch</p>
            <h2 id="contact-title">Let&apos;s build<br /><em>clarity.</em></h2>
            <p className="dialog-intro">Tell us what you&apos;re working through. We&apos;ll bring curiosity and a clear next step.</p>
            <div className="dialog-location-badge"><span className="location-dot" /> Location: Remote · Worldwide</div>
            <ContactForm onSuccess={() => setSent(true)} />
          </>
        )}
      </div>
    </dialog>
  )
}
