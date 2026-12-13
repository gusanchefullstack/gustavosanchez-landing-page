'use client'

import { useState, type FormEvent } from 'react'
import { Icon } from './icons'
import { buttonClass, fieldStyle, panel } from './ui'

type FieldName = 'name' | 'email' | 'message'
type Field = { key: FieldName; label: string; placeholder: string }
export const fields: Field[] = [
  { key: 'name', label: 'Name', placeholder: 'Your name' },
  { key: 'email', label: 'Email', placeholder: 'you@example.com' },
  { key: 'message', label: 'Message', placeholder: 'Tell me what you are trying to ship.' },
]

export function ContactField({ field, error, clear, prefix = 'contact' }: { field: Field; error?: string; clear?: () => void; prefix?: string }) {
  const id = `${prefix}-${field.key}`
  const props = { id, name: field.key, placeholder: field.placeholder, className: fieldStyle, 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? `${id}-error` : undefined, onChange: clear, required: true }
  return (
    <div>
      <label className="mb-2 block text-sm font-bold" htmlFor={id}>{field.label}</label>
      {field.key === 'message'
        ? <textarea {...props} rows={5} />
        : <input {...props} type={field.key === 'email' ? 'email' : 'text'} autoComplete={field.key === 'email' ? 'email' : 'name'} />}
      {error && <p id={`${id}-error`} className="mt-2 text-sm font-semibold text-danger">{error}</p>}
    </div>
  )
}

type Status = 'idle' | 'sending' | 'sent' | 'error'

/** Validates locally, then posts to Formspree (`endpoint`), which emails the message to Gustavo. */
export function ContactForm({ endpoint, note, success, failure }: { endpoint: string; note: string; success: string; failure: string }) {
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const data = new FormData(form)
    const next: typeof errors = {}
    for (const field of fields) {
      const value = String(data.get(field.key) ?? '').trim()
      if (!value) next[field.key] = `${field.label} is required.`
      else if (field.key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) next.email = 'Enter a valid email address.'
    }
    setErrors(next)
    const first = fields.find(f => next[f.key])
    if (first) {
      setStatus('idle')
      requestAnimationFrame(() => document.getElementById(`contact-${first.key}`)?.focus())
      return
    }
    setStatus('sending')
    try {
      const response = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!response.ok) throw new Error(`Formspree responded ${response.status}`)
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }
  const clear = (key: FieldName) => () => {
    setErrors(previous => ({ ...previous, [key]: undefined }))
    if (status !== 'sending') setStatus('idle')
  }
  return (
    <form onSubmit={submit} noValidate className={`${panel} grid content-start gap-5 p-5 sm:p-7`}>
      <h2 className="text-2xl font-bold">Send a message</h2>
      <p className="text-sm leading-relaxed text-quiet">{note}</p>
      {fields.map(field => <ContactField key={field.key} field={field} error={errors[field.key]} clear={clear(field.key)} />)}
      {/* Honeypot: hidden from people; Formspree discards submissions that fill it. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <input type="hidden" name="_subject" value="New message from gustavosanchez.dev" />
      <div>
        <button type="submit" disabled={status === 'sending'} className={`${buttonClass()} disabled:cursor-wait disabled:opacity-70`}>
          {status === 'sending' ? 'Sending…' : 'Send message'}<Icon name="arrow" size={18} />
        </button>
        {/* Live region stays mounted (for screen readers) but takes no space until it has a message. */}
        <div aria-live="polite" className="mt-5 empty:mt-0">
        {status === 'sent' && <p role="status" className="flex items-center gap-2 rounded-lg border border-line bg-tint p-3 text-sm font-semibold text-accent"><Icon name="check" size={18} /> {success}</p>}
          {status === 'error' && <p role="alert" className="rounded-lg border border-danger bg-tint p-3 text-sm font-semibold text-danger">{failure}</p>}
        </div>
      </div>
    </form>
  )
}
