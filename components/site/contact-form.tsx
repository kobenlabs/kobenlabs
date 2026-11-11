'use client'

import { useState, type KeyboardEvent } from 'react'
import { useForm } from 'react-hook-form'
import { ArrowLeft, ArrowRight, Check, Code2, Compass, MessagesSquare, Workflow } from 'lucide-react'
import { contactFieldSchemas, contactIntentOptions, contactSchema, type ContactFormValues } from '@/lib/contact-schema'

const stepFields = ['name', 'email', 'intent', 'message'] as const
const stepLabels = ['About you', 'Email', 'What you need', 'Details']
const intentIcons = [Code2, Workflow, Compass, MessagesSquare]

export function ContactForm({ onSuccess }: { onSuccess: () => void }) {
  const [step, setStep] = useState(0)
  const [serverError, setServerError] = useState('')
  const { register, handleSubmit, setError, clearErrors, getValues, setValue, watch, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({ defaultValues: { name: '', email: '', intent: '', message: '', website: '' } })
  const selectedIntent = watch('intent')

  const validateStep = () => {
    const field = stepFields[step]
    const value = getValues(field)
    if (field === 'intent' && !value) {
      setError('intent', { type: 'manual', message: 'Choose the option that best fits.' })
      return false
    }
    const result = contactFieldSchemas[field].safeParse(value)
    if (!result.success) {
      setError(field, { type: 'manual', message: result.error.issues[0]?.message ?? 'Please check this answer.' })
      return false
    }
    clearErrors(field)
    return true
  }

  const goNext = () => {
    if (step < stepFields.length - 1 && validateStep()) setStep((current) => current + 1)
  }

  const goBack = () => setStep((current) => Math.max(0, current - 1))

  const handleEnter = (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing || event.keyCode === 229) return
    if (step < 2 && event.target instanceof HTMLInputElement && event.target.type !== 'radio') {
      event.preventDefault()
      goNext()
    }
  }

  const submit = handleSubmit(async (values) => {
    setServerError('')
    const parsed = contactSchema.safeParse(values)
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0]
        if (field === 'name' || field === 'email' || field === 'intent' || field === 'message') {
          setError(field, { type: 'manual', message: issue.message })
        }
      }
      return
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      })
      if (!response.ok) throw new Error('The message could not be sent right now.')
      onSuccess()
    } catch {
      setServerError('We couldn’t send that just now. Please try again in a moment.')
    }
  })

  const firstName = getValues('name').trim().split(/\s+/)[0]
  const progress = ((step + 1) / stepFields.length) * 100

  return (
    <form className="contact-form contact-form--steps" onSubmit={submit} onKeyDown={handleEnter} noValidate>
      <div className="contact-progress-track" role="progressbar" aria-label="Contact form progress" aria-valuemin={1} aria-valuemax={stepFields.length} aria-valuenow={step + 1}>
        <span style={{ width: `${progress}%` }} />
      </div>
      <nav className="contact-stepper" aria-label="Contact form steps">
        {stepLabels.map((label, index) => (
          <button key={label} type="button" className={index === step ? 'contact-stepper-item contact-stepper-item--current' : index < step ? 'contact-stepper-item contact-stepper-item--complete' : 'contact-stepper-item'} aria-current={index === step ? 'step' : undefined} aria-label={index < step ? `Edit ${label}` : `Step ${index + 1}: ${label}`} disabled={index > step} onClick={() => setStep(index)}>
            <span className="contact-stepper-number">{index < step ? <Check size={12} /> : `0${index + 1}`}</span>
            <span className="contact-stepper-label">{label}</span>
          </button>
        ))}
      </nav>

      <div key={step} className="contact-step-content" aria-live="polite">
        {step === 0 && (
          <div className="contact-step-panel">
            <p className="contact-step-kicker">01 / A GOOD START</p>
            <h3 id="contact-step-title">What should we call you?</h3>
            <label className="contact-field" htmlFor="contact-name">Your name
              <input id="contact-name" autoComplete="name" placeholder="Jane Doe" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} {...register('name')} />
              {errors.name && <span className="field-error" id="name-error">{errors.name.message}</span>}
            </label>
          </div>
        )}

        {step === 1 && (
          <div className="contact-step-panel">
            <p className="contact-step-kicker">02 / WHERE TO FIND YOU</p>
            <h3 id="contact-step-title">{firstName ? `Nice to meet you, ${firstName}.` : 'Nice to meet you.'}<br />What&apos;s your email?</h3>
            <label className="contact-field" htmlFor="contact-email">Email address
              <input id="contact-email" type="email" autoComplete="email" placeholder="jane@company.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} {...register('email')} />
              {errors.email && <span className="field-error" id="email-error">{errors.email.message}</span>}
            </label>
          </div>
        )}

        {step === 2 && (
          <div className="contact-step-panel">
            <p className="contact-step-kicker">03 / YOUR GOALS</p>
            <h3 id="contact-step-title">What brings you to Koben Labs?</h3>
            <fieldset className="intent-fieldset" aria-describedby={errors.intent ? 'intent-error' : undefined}>
              <legend className="sr-only">Choose the kind of help you&apos;re looking for</legend>
              <div className="intent-grid">
                {contactIntentOptions.map((option, index) => {
                  const Icon = intentIcons[index]
                  return (
                    <label className={`intent-option ${selectedIntent === option.value ? 'intent-option--selected' : ''}`} key={option.value}>
                      <input type="radio" value={option.value} aria-invalid={Boolean(errors.intent)} {...register('intent', { onChange: () => clearErrors('intent') })} />
                      <span className="intent-option-content">
                        <span className="intent-option-icon"><Icon size={18} /></span>
                        <strong>{option.value}</strong>
                        <span className="intent-option-description">{option.description}</span>
                      </span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
            {errors.intent && <span className="field-error" id="intent-error">{errors.intent.message}</span>}
          </div>
        )}

        {step === 3 && (
          <div className="contact-step-panel">
            <p className="contact-step-kicker">04 / THE DETAILS</p>
            <h3 id="contact-step-title">Could you share a few more details with us?</h3>
            <label className="contact-field" htmlFor="contact-message">A little context goes a long way
              <textarea id="contact-message" rows={4} placeholder="Goals, timing, or anything that would help us understand." aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} {...register('message')} />
              {errors.message && <span className="field-error" id="message-error">{errors.message.message}</span>}
            </label>
          </div>
        )}
      </div>

      <label className="honeypot" aria-hidden="true">Leave this field empty<input tabIndex={-1} autoComplete="off" {...register('website')} /></label>
      {serverError && <p className="field-error" role="alert">{serverError}</p>}
      <div className="contact-step-actions">
        {step > 0 && <button className="button button--outline contact-back" type="button" onClick={goBack}><ArrowLeft size={16} /> Back</button>}
        {step < stepFields.length - 1 ? (
          <button className="button button--primary form-submit" type="button" onClick={(event) => { event.preventDefault(); goNext() }}>Continue <ArrowRight size={16} /></button>
        ) : (
          <button className="button button--primary form-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Send message'} <ArrowRight size={16} /></button>
        )}
      </div>
      <p className="form-note">You can revisit earlier answers before sending.</p>
    </form>
  )
}
