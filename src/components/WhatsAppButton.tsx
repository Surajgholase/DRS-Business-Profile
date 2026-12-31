import { MessageSquare } from 'lucide-react'
import { BRAND } from '../data/drsData'

/**
 * Restrained square-cut WhatsApp contact shortcut matching the site palette.
 */
export function WhatsAppButton() {
  return (
    <a
      href={BRAND.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DRS Group on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-11 px-4 rounded-[2px] bg-[var(--ink)] text-[var(--ground)] border border-[var(--rule-2)] shadow-[0_6px_20px_var(--shadow-2)] hover:bg-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors duration-200 no-underline font-mono-tech text-[12px]"
    >
      <MessageSquare size={15} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
