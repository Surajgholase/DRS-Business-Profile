import { useState, type FormEvent } from 'react'
import {
  Phone,
  Mail,
  Globe,
  MapPin,
  ArrowUpRight,
  Copy,
  Check,
  Send,
} from 'lucide-react'
import { BRAND, NAV_LINKS, DIVISIONS, SERVICE_INTEREST_OPTIONS } from '../data/drsData'
import {
  FIELD_LIMITS,
  sanitizeSingleLine,
  sanitizeMultiline,
  isValidEmail,
  isValidPhone,
} from '../utils/sanitize'

interface ContactFooterSectionProps {
  onNavigate: (href: string) => void
  onOpenLegal: (path: '/privacy-policy' | '/terms-and-conditions') => void
}

interface FormState {
  fullName: string
  companyName: string
  email: string
  phone: string
  service: string
  requirements: string
}

const INITIAL_FORM: FormState = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  service: SERVICE_INTEREST_OPTIONS[0],
  requirements: '',
}

export function ContactFooterSection({ onNavigate, onOpenLegal }: ContactFooterSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null)
  const [preparedText, setPreparedText] = useState<string>('')
  const [copied, setCopied] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [lastSubmitAt, setLastSubmitAt] = useState(0)
  const [rateLimitMsg, setRateLimitMsg] = useState('')

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {}
    const cleanName = sanitizeSingleLine(form.fullName, FIELD_LIMITS.fullName)
    const cleanCompany = sanitizeSingleLine(form.companyName, FIELD_LIMITS.companyName)
    const cleanEmail = sanitizeSingleLine(form.email, FIELD_LIMITS.email)
    const cleanPhone = sanitizeSingleLine(form.phone, FIELD_LIMITS.phone)
    const cleanReq = sanitizeMultiline(form.requirements, FIELD_LIMITS.requirements)

    if (!cleanName) next.fullName = 'Please enter your full name.'
    if (!cleanCompany) next.companyName = 'Please enter your company name.'
    if (!isValidEmail(cleanEmail)) {
      next.email = 'Please provide a valid email address.'
    }
    if (!isValidPhone(cleanPhone)) {
      next.phone = 'Please enter a valid contact number (8 to 15 digits).'
    }
    if (!cleanReq || cleanReq.length < 12) {
      next.requirements = 'Please describe your project requirements (at least 12 characters).'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    // Silently drop automated bot submissions filling the hidden honeypot field
    if (honeypot.trim().length > 0) return

    const now = Date.now()
    if (now - lastSubmitAt < 5000) {
      setRateLimitMsg('Please wait a few seconds before preparing another inquiry.')
      return
    }
    setRateLimitMsg('')

    if (!validate()) return

    const cleanName = sanitizeSingleLine(form.fullName, FIELD_LIMITS.fullName)
    const cleanCompany = sanitizeSingleLine(form.companyName, FIELD_LIMITS.companyName)
    const cleanEmail = sanitizeSingleLine(form.email, FIELD_LIMITS.email)
    const cleanPhone = sanitizeSingleLine(form.phone, FIELD_LIMITS.phone)
    const cleanService = SERVICE_INTEREST_OPTIONS.includes(form.service)
      ? form.service
      : SERVICE_INTEREST_OPTIONS[0]
    const cleanReq = sanitizeMultiline(form.requirements, FIELD_LIMITS.requirements)

    const subject = `Project Inquiry: ${cleanService} (${cleanCompany})`
    const bodyLines = [
      `Hello DRS Group Team,`,
      ``,
      `Name: ${cleanName}`,
      `Company: ${cleanCompany}`,
      `Email: ${cleanEmail}`,
      `Phone: ${cleanPhone}`,
      `Service Interest: ${cleanService}`,
      ``,
      `Project Requirements:`,
      cleanReq,
      ``,
      `Submitted from www.drsss.net website inquiry form.`,
    ]
    const body = bodyLines.join('\n')
    const href = `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setLastSubmitAt(now)
    setPreparedText(`Subject: ${subject}\n\n${body}`)
    setPreparedMailto(href)
    setCopied(false)
  }

  const handleCopy = async () => {
    if (!preparedText) return
    try {
      await navigator.clipboard.writeText(preparedText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 3000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div id="contact" className="bg-[var(--night)] text-[var(--night-ink)] relative overflow-hidden">
      {/* Subtle architectural DRS globe watermark (Drawbore night motif) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -left-24 bottom-24 w-[440px] h-[440px] opacity-[0.06]"
        fill="none"
        stroke="#E8E9E5"
        strokeWidth="1.2"
      >
        <circle cx="200" cy="200" r="180" />
        <circle cx="200" cy="200" r="158" />
        <ellipse cx="200" cy="200" rx="90" ry="158" />
        <line x1="42" y1="200" x2="358" y2="200" />
        <path d="M62 128 Q200 175 338 128" />
        <path d="M62 272 Q200 225 338 272" />
      </svg>

      {/* Main Closing CTA & Validated Form */}
      <section className="sec-pad relative z-10">
        <div className="container-drs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left 5 cols: Statement & genuine contact details */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-12">
              <div>
                <span className="eyebrow eyebrow-night">Section 12 · Contact</span>
                <h2 className="h-close text-[var(--night-ink)] mt-5 mb-0">
                  LET&apos;S BUILD THE{' '}
                  <span className="text-[var(--night-66)] block">
                    FUTURE TOGETHER.
                  </span>
                </h2>
                <p className="text-[17px] leading-[1.55] text-[var(--night-66)] mt-6 max-w-[26rem]">
                  Let&apos;s Grow and Succeed Together. Connect with DRS Group to discuss consultancy transformation, engineering infrastructure, or partnership opportunities.
                </p>
              </div>

              {/* Contact ledger */}
              <div className="border-t border-[var(--night-rule)] divide-y divide-[var(--night-rule)]">
                <a
                  href={BRAND.phoneHref}
                  className="py-4 flex items-center justify-between gap-4 no-underline text-[var(--night-ink)] hover:text-[var(--accent)] transition-colors group"
                >
                  <div className="flex items-center gap-3.5">
                    <Phone size={17} className="text-[var(--accent)] shrink-0" />
                    <div>
                      <div className="font-mono-tech text-[11px] text-[var(--night-66)]">Phone</div>
                      <div className="text-[16px] font-medium">{BRAND.phone}</div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-[var(--night-66)] group-hover:text-[var(--accent)]" />
                </a>

                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-4 no-underline text-[var(--night-ink)] hover:text-[var(--accent)] transition-colors group"
                >
                  <div className="flex items-center gap-3.5">
                    <Send size={16} className="text-[var(--accent)] shrink-0" />
                    <div>
                      <div className="font-mono-tech text-[11px] text-[var(--night-66)]">WhatsApp</div>
                      <div className="text-[16px] font-medium">Message on WhatsApp</div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-[var(--night-66)] group-hover:text-[var(--accent)]" />
                </a>

                <a
                  href={BRAND.emailHref}
                  className="py-4 flex items-center justify-between gap-4 no-underline text-[var(--night-ink)] hover:text-[var(--accent)] transition-colors group"
                >
                  <div className="flex items-center gap-3.5">
                    <Mail size={17} className="text-[var(--accent)] shrink-0" />
                    <div>
                      <div className="font-mono-tech text-[11px] text-[var(--night-66)]">Email</div>
                      <div className="text-[16px] font-medium">{BRAND.email}</div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-[var(--night-66)] group-hover:text-[var(--accent)]" />
                </a>

                <a
                  href={BRAND.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-4 no-underline text-[var(--night-ink)] hover:text-[var(--accent)] transition-colors group"
                >
                  <div className="flex items-center gap-3.5">
                    <Globe size={17} className="text-[var(--accent)] shrink-0" />
                    <div>
                      <div className="font-mono-tech text-[11px] text-[var(--night-66)]">Official Website</div>
                      <div className="text-[16px] font-medium">{BRAND.websiteDisplay}</div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-[var(--night-66)] group-hover:text-[var(--accent)]" />
                </a>

                <div className="py-4 flex items-center gap-3.5 text-[var(--night-ink)]">
                  <MapPin size={17} className="text-[var(--accent)] shrink-0" />
                  <div>
                    <div className="font-mono-tech text-[11px] text-[var(--night-66)]">Coverage</div>
                    <div className="text-[15.5px]">{BRAND.location}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 cols: Validated Contact Form */}
            <div className="lg:col-span-7 border border-[var(--night-rule)] bg-[#1d1a15] p-6 sm:p-10">
              <div className="flex items-center justify-between pb-5 mb-7 border-b border-[var(--night-rule)]">
                <span className="font-mono-tech text-[12px] text-[var(--night-ink)] font-medium">
                  Project Inquiry Form
                </span>
                <span className="font-mono-tech text-[11px] text-[var(--night-66)]">
                  All fields required
                </span>
              </div>

              {!preparedMailto ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Hidden honeypot field to filter automated bots */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="c-website">Leave blank</label>
                    <input
                      id="c-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="c-name" className="block font-mono-tech text-[12px] text-[var(--night-66)] mb-2">
                        Full Name
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        maxLength={FIELD_LIMITS.fullName}
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="e.g. Rajesh Sharma"
                        className="w-full h-12 px-4 bg-[var(--night)] border border-[var(--night-rule)] rounded-[8px] text-[var(--night-ink)] text-[15px] placeholder:text-[var(--night-66)]/45 focus:outline-none focus:border-[var(--accent)] transition-colors"
                      />
                      {errors.fullName && (
                        <p className="font-mono-tech text-[11.5px] text-[#e87c63] mt-1.5 mb-0">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="c-company" className="block font-mono-tech text-[12px] text-[var(--night-66)] mb-2">
                        Company Name
                      </label>
                      <input
                        id="c-company"
                        type="text"
                        maxLength={FIELD_LIMITS.companyName}
                        autoComplete="organization"
                        value={form.companyName}
                        onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                        placeholder="Organization name"
                        className="w-full h-12 px-4 bg-[var(--night)] border border-[var(--night-rule)] rounded-[8px] text-[var(--night-ink)] text-[15px] placeholder:text-[var(--night-66)]/45 focus:outline-none focus:border-[var(--accent)] transition-colors"
                      />
                      {errors.companyName && (
                        <p className="font-mono-tech text-[11.5px] text-[#e87c63] mt-1.5 mb-0">
                          {errors.companyName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="c-email" className="block font-mono-tech text-[12px] text-[var(--night-66)] mb-2">
                        Email Address
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        maxLength={FIELD_LIMITS.email}
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full h-12 px-4 bg-[var(--night)] border border-[var(--night-rule)] rounded-[8px] text-[var(--night-ink)] text-[15px] placeholder:text-[var(--night-66)]/45 focus:outline-none focus:border-[var(--accent)] transition-colors"
                      />
                      {errors.email && (
                        <p className="font-mono-tech text-[11.5px] text-[#e87c63] mt-1.5 mb-0">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="c-phone" className="block font-mono-tech text-[12px] text-[var(--night-66)] mb-2">
                        Phone Number
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        maxLength={FIELD_LIMITS.phone}
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full h-12 px-4 bg-[var(--night)] border border-[var(--night-rule)] rounded-[8px] text-[var(--night-ink)] text-[15px] placeholder:text-[var(--night-66)]/45 focus:outline-none focus:border-[var(--accent)] transition-colors"
                      />
                      {errors.phone && (
                        <p className="font-mono-tech text-[11.5px] text-[#e87c63] mt-1.5 mb-0">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-service" className="block font-mono-tech text-[12px] text-[var(--night-66)] mb-2">
                      Service Interest
                    </label>
                    <select
                      id="c-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full h-12 px-4 bg-[var(--night)] border border-[var(--night-rule)] rounded-[8px] text-[var(--night-ink)] text-[15px] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    >
                      {SERVICE_INTEREST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="c-req" className="block font-mono-tech text-[12px] text-[var(--night-66)] mb-2">
                      Project Requirements
                    </label>
                    <textarea
                      id="c-req"
                      rows={4}
                      maxLength={FIELD_LIMITS.requirements}
                      value={form.requirements}
                      onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                      placeholder="Number of sites/branches, systems in scope (HVAC, UPS, FM, electrical), timeline..."
                      className="w-full p-4 bg-[var(--night)] border border-[var(--night-rule)] rounded-[8px] text-[var(--night-ink)] text-[15px] placeholder:text-[var(--night-66)]/45 focus:outline-none focus:border-[var(--accent)] transition-colors resize-y"
                    />
                    {errors.requirements && (
                      <p className="font-mono-tech text-[11.5px] text-[#e87c63] mt-1.5 mb-0">
                        {errors.requirements}
                      </p>
                    )}
                    {rateLimitMsg && (
                      <p className="font-mono-tech text-[11.5px] text-[#e87c63] mt-2 mb-0">
                        {rateLimitMsg}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button type="submit" className="btn-drs btn-drs-night group">
                      <span>START A CONVERSATION</span>
                      <Send size={15} className="transition-transform group-hover:translate-x-0.5" />
                    </button>
                    <span className="font-mono-tech text-[11px] text-[var(--night-66)] max-w-[22rem]">
                      This static preview prepares a draft email to {BRAND.email}. Read our{' '}
                      <a
                        href="/privacy-policy"
                        onClick={(e) => {
                          e.preventDefault()
                          onOpenLegal('/privacy-policy')
                        }}
                        className="text-[var(--night-ink)] underline underline-offset-2"
                      >
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="p-5 border border-[var(--accent-50)] bg-[var(--accent-08)]">
                    <div className="font-mono-tech text-[12px] text-[#f09b87] font-medium mb-1">
                      Inquiry Brief Validated &amp; Ready to Send
                    </div>
                    <p className="text-[14px] text-[var(--night-66)] m-0 leading-[1.55]">
                      Because no server-side email API is configured here, this inquiry has not been auto-sent. Open it in your email application to send directly to <strong className="text-[var(--night-ink)]">{BRAND.email}</strong>, or copy the brief below.
                    </p>
                  </div>

                  <pre className="p-4 bg-[var(--night)] border border-[var(--night-rule)] font-mono-tech text-[12px] text-[var(--night-ink)] whitespace-pre-wrap overflow-x-auto max-h-[240px]">
                    {preparedText}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <a href={preparedMailto} className="btn-drs btn-drs-accent !min-h-[48px] !px-6 no-underline">
                      <Mail size={16} />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="btn-drs btn-drs-night-ghost !min-h-[48px]"
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                      <span>{copied ? 'Copied Brief' : 'Copy Inquiry Brief'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPreparedMailto(null)
                        setForm(INITIAL_FORM)
                      }}
                      className="font-mono-tech text-[12px] text-[var(--night-66)] hover:text-[var(--night-ink)] bg-transparent border-0 cursor-pointer underline underline-offset-4 ml-auto"
                    >
                      Edit / New Inquiry
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Drawbore 5-column dark footer */}
      <footer className="relative z-10 border-t border-[var(--night-rule)] pt-16 pb-10">
        <div className="container-drs">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[var(--night-rule)]">
            {/* Brand column */}
            <div className="lg:col-span-4 space-y-5">
              <div className="flex items-center gap-3.5">
                <span className="w-11 h-11 border border-[var(--night-rule)] p-1.5 flex items-center justify-center bg-transparent">
                  <img
                    src={BRAND.logoWhite}
                    alt="DRS Group logo"
                    className="w-full h-full object-contain"
                  />
                </span>
                <div>
                  <div className="font-display-wide text-[22px] font-semibold tracking-[-0.02em] leading-none text-[var(--night-ink)]">
                    DRS Group
                  </div>
                  <div className="font-mono-tech text-[11px] text-[var(--night-66)] mt-1">
                    Group of Companies
                  </div>
                </div>
              </div>
              <p className="text-[14.5px] leading-[1.6] text-[var(--night-66)] max-w-[23rem] m-0">
                Empowering Businesses, Driving Success. Expert business strategies, facilities management transformation, engineering infrastructure, and community initiatives across India.
              </p>
            </div>

            {/* Divisions */}
            <div className="lg:col-span-3">
              <div className="font-mono-tech text-[12px] text-[var(--night-66)] mb-4">
                Divisions
              </div>
              <ul className="space-y-2.5 list-none p-0 m-0">
                {DIVISIONS.map((div) => (
                  <li key={div.id}>
                    <a
                      href={div.targetId}
                      onClick={(e) => {
                        e.preventDefault()
                        onNavigate(div.targetId)
                      }}
                      className="text-[14.5px] text-[var(--night-ink)]/85 hover:text-[var(--accent)] transition-colors no-underline"
                    >
                      {div.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-2">
              <div className="font-mono-tech text-[12px] text-[var(--night-66)] mb-4">
                Navigation
              </div>
              <ul className="space-y-2 list-none p-0 m-0">
                {NAV_LINKS.slice(0, 6).map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        onNavigate(link.href)
                      }}
                      className="text-[14px] text-[var(--night-ink)]/80 hover:text-[var(--accent)] transition-colors no-underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3">
              <div className="font-mono-tech text-[12px] text-[var(--night-66)] mb-4">
                Contact Details
              </div>
              <ul className="space-y-2.5 list-none p-0 m-0 text-[14.5px]">
                <li>
                  <a href={BRAND.phoneHref} className="text-[var(--night-ink)] hover:text-[var(--accent)] no-underline transition-colors">
                    {BRAND.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--night-ink)] hover:text-[var(--accent)] no-underline transition-colors"
                  >
                    WhatsApp Chat
                  </a>
                </li>
                <li>
                  <a href={BRAND.emailHref} className="text-[var(--night-ink)] hover:text-[var(--accent)] no-underline transition-colors">
                    {BRAND.email}
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--night-ink)] hover:text-[var(--accent)] no-underline transition-colors"
                  >
                    {BRAND.websiteDisplay}
                  </a>
                </li>
                <li className="text-[var(--night-66)] text-[13.5px] pt-1">
                  {BRAND.location}
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[12px] text-[var(--night-66)]">
            <span>© {new Date().getFullYear()} DRS Group of Companies. All rights reserved.</span>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault()
                  onOpenLegal('/privacy-policy')
                }}
                className="text-[var(--night-66)] hover:text-[var(--night-ink)] transition-colors no-underline"
              >
                Privacy Policy
              </a>
              <a
                href="/terms-and-conditions"
                onClick={(e) => {
                  e.preventDefault()
                  onOpenLegal('/terms-and-conditions')
                }}
                className="text-[var(--night-66)] hover:text-[var(--night-ink)] transition-colors no-underline"
              >
                Terms &amp; Conditions
              </a>
              <span>Empowering Businesses, Driving Success</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
