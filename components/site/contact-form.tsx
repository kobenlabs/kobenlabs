'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { ArrowRight } from 'lucide-react'
import { contactSchema, type ContactInput } from '@/lib/contact-schema'

export function ContactForm({ onSuccess }: { onSuccess: () => void }) {
  const [serverError, setServerError] = useState('')
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<ContactInput>({ defaultValues: { name: '', email: '', message: '', website: '' } })

  const submit = handleSubmit(async (values) => {
    setServerError('')
    const parsed = contactSchema.safeParse(values)
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0]
        if (field === 'name' || field === 'email' || field === 'message') setError(field, { message: issue.message })
      }
      return
    }
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(parsed.data) })
      if (!response.ok) throw new Error('The message could not be sent right now.')
      onSuccess()
    } catch {
      setServerError('We couldn’t send that just now. Please try again in a moment.')
    }
  })

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-row">
        <label>Name<input autoComplete="name" placeholder="Your name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} {...register('name')} />{errors.name && <span className="field-error" id="name-error">{errors.name.message}</span>}</label>
        <label>Work email<input type="email" autoComplete="email" placeholder="you@company.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} {...register('email')} />{errors.email && <span className="field-error" id="email-error">{errors.email.message}</span>}</label>
      </div>
      <label>What&apos;s on your mind?<textarea rows={4} placeholder="A little context is a great place to start." aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} {...register('message')} />{errors.message && <span className="field-error" id="message-error">{errors.message.message}</span>}</label>
      <label className="honeypot" aria-hidden="true">Leave this field empty<input tabIndex={-1} autoComplete="off" {...register('website')} /></label>
      {serverError && <p className="field-error" role="alert">{serverError}</p>}
      <button className="button button--primary form-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Send message'} <ArrowRight size={16} /></button>
      <p className="form-note">No pressure, no pitch deck. Just a useful first conversation.</p>
    </form>
  )
}
