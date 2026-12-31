import { useEffect, useState, type FormEvent } from 'react'
import { X, Mail, Copy, Check } from 'lucide-react'
import { BRAND, SERVICE_INTEREST_OPTIONS } from '../data/drsData'
import {
  FIELD_LIMITS,
  sanitizeSingleLine,
  sanitizeMultiline,
  isValidEmail,
} from '../utils/sanitize'

interface InquiryModalProps {
  open: boolean
  onClose: () => void
}

export function InquiryModal({ open, onClose }: InquiryModalProps) {
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState(SERVICE_INTEREST_OPTIONS[0])
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [prepared, setPrepared] = useState<{ mailto: string; text: string } | null>(null)
  const [copied, setCopied] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [lastSubmitAt, setLastSubmitAt] = useState(0)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) {
      window.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (honeypot.trim().length > 0) return

    const now = Date.now()
    if (now - lastSubmitAt < 5000) {
      setError('Please wait a few seconds before submitting again.')
      return
    }

    const cleanName = sanitizeSingleLine(name, FIELD_LIMITS.fullName)
    const cleanCompany = sanitizeSingleLine(company, FIELD_LIMITS.companyName)
    const cleanEmail = sanitizeSingleLine(email, FIELD_LIMITS.email)
    const cleanNotes = sanitizeMultiline(notes, FIELD_LIMITS.requirements)
    const cleanService = SERVICE_INTEREST_OPTIONS.includes(service)
      ? service
      : SERVICE_INTEREST_OPTIONS[0]

    if (!cleanName || !isValidEmail(cleanEmail)) {
      setError('Please enter your name and a valid email address.')
      return
    }
    setError('')
    const subject = `DRS Inquiry: ${cleanService}${cleanCompany ? ` (${cleanCompany})` : ''}`
    const body = [
      `Hello DRS Group Team,`,
      ``,
      `Name: ${cleanName}`,
      `Company: ${cleanCompany || 'Not specified'}`,
      `Email: ${cleanEmail}`,
      `Service Interest: ${cleanService}`,
      ``,
      `Project Details:`,
      cleanNotes || 'Requesting an introductory discussion.',
    ].join('\n')
    const mailto = `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setLastSubmitAt(now)
    setPrepared({ mailto, text: `Subject: ${subject}\n\n${body}` })
  }

  const handleCopy = async () => {
    if (!prepared) return
    try {
      await navigator.clipboard.writeText(prepared.text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] bg-[var(--backdrop)] backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
    >
      <div
        className="modal-animate w-full max-w-[560px] bg-[var(--sheet)] border border-[var(--rule-2)] rounded-[14px] p-6 sm:p-8 shadow-[0_30px_80px_var(--shadow-2)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h2
              id="inquiry-modal-title"
              className="font-display text-[28px] font-medium tracking-[-0.03em] leading-[1.08] text-[var(--ink)] m-0"
            >
              Start a conversation
            </h2>
            <p className="text-[14.5px] text-[var(--ink-66)] mt-1.5 mb-0">
              A few lines is enough. We respond via {BRAND.email} and {BRAND.phone}.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-10 h-10 rounded-[2px] border border-[var(--rule-2)] flex items-center justify-center bg-transparent hover:border-[var(--ink)] transition-colors cursor-pointer text-[var(--ink)] shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {!prepared ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="m-website">Leave blank</label>
              <input
                id="m-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono-tech text-[12px] text-[var(--ink-66)] mb-1.5">
                  Your name *
                </label>
                <input
                  type="text"
                  maxLength={FIELD_LIMITS.fullName}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-[8px] bg-[var(--ground)] border border-[var(--rule-2)] text-[var(--ink)] text-[14.5px]"
                />
              </div>
              <div>
                <label className="block font-mono-tech text-[12px] text-[var(--ink-66)] mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  maxLength={FIELD_LIMITS.email}
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-[8px] bg-[var(--ground)] border border-[var(--rule-2)] text-[var(--ink)] text-[14.5px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono-tech text-[12px] text-[var(--ink-66)] mb-1.5">
                  Company
                </label>
                <input
                  type="text"
                  maxLength={FIELD_LIMITS.companyName}
                  autoComplete="organization"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-[8px] bg-[var(--ground)] border border-[var(--rule-2)] text-[var(--ink)] text-[14.5px]"
                />
              </div>
              <div>
                <label className="block font-mono-tech text-[12px] text-[var(--ink-66)] mb-1.5">
                  Service
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full h-11 px-3 rounded-[8px] bg-[var(--ground)] border border-[var(--rule-2)] text-[var(--ink)] text-[14px]"
                >
                  {SERVICE_INTEREST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-mono-tech text-[12px] text-[var(--ink-66)] mb-1.5">
                Scope, number of locations, or anything else
              </label>
              <textarea
                rows={3}
                maxLength={FIELD_LIMITS.requirements}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Pan-India branches, HVAC / UPS optimization, electrical audit..."
                className="w-full p-3.5 rounded-[8px] bg-[var(--ground)] border border-[var(--rule-2)] text-[var(--ink)] text-[14.5px] resize-y"
              />
            </div>

            {error && (
              <p className="font-mono-tech text-[12px] text-[var(--err)] m-0">
                {error}
              </p>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <button type="submit" className="btn-drs !min-h-[46px] !px-6">
                Prepare inquiry email
              </button>
              <span className="font-mono-tech text-[11px] text-[var(--ink-66)]">
                Direct handoff to {BRAND.email}
              </span>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <p className="text-[14px] text-[var(--ink-80)] m-0 leading-[1.55]">
              Your inquiry is formatted and ready. Open your email client to send it to <strong>{BRAND.email}</strong> or copy the text.
            </p>
            <pre className="p-3.5 rounded-[8px] bg-[var(--ground)] border border-[var(--rule)] font-mono-tech text-[11.5px] text-[var(--ink)] whitespace-pre-wrap max-h-[200px] overflow-y-auto">
              {prepared.text}
            </pre>
            <div className="flex flex-wrap gap-3">
              <a href={prepared.mailto} className="btn-drs btn-drs-accent no-underline">
                <Mail size={15} />
                <span>Open Email Client</span>
              </a>
              <button type="button" onClick={handleCopy} className="btn-drs btn-drs-ghost">
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Copied' : 'Copy Brief'}</span>
              </button>
              <button
                type="button"
                onClick={() => setPrepared(null)}
                className="font-mono-tech text-[12px] text-[var(--ink-66)] bg-transparent border-0 cursor-pointer underline underline-offset-4 ml-auto"
              >
                Edit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
