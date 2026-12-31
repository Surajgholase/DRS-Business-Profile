import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { BRAND, NAV_LINKS } from '../data/drsData'

interface NavbarProps {
  activeSection: string
  onNavigate: (href: string) => void
  onOpenInquiry: () => void
}

export function Navbar({ activeSection, onNavigate, onOpenInquiry }: NavbarProps) {
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [timeStr, setTimeStr] = useState('')

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date()
        const fmt = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now)
        setTimeStr(fmt)
      } catch {
        setTimeStr('')
      }
    }
    updateClock()
    const timer = window.setInterval(updateClock, 30000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setMenuOpen(false)
    onNavigate(href)
  }

  return (
    <>
      <header
        className={`drs-nav fixed top-0 left-0 right-0 z-50 h-16 flex items-center ${
          solid ? 'is-solid' : 'bg-transparent'
        }`}
      >
        <div className="container-drs flex items-center justify-between gap-4">
          {/* Brand mark */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-3 shrink-0 group no-underline text-[var(--ink)]"
          >
            <span className="w-9 h-9 border border-[var(--rule-2)] bg-[var(--sheet)] flex items-center justify-center p-1 transition-colors duration-300 group-hover:border-[var(--ink)]">
              <img
                src={BRAND.logoDark}
                alt="DRS Group logo"
                className="w-full h-full object-contain"
              />
            </span>
            <span className="flex items-baseline gap-2.5">
              <span className="font-display-wide text-[17px] font-semibold tracking-[-0.02em] leading-none">
                DRS Group
              </span>
              <span className="hidden xl:inline font-mono-tech text-[12px] text-[var(--ink-66)] leading-none">
                Consultancy · Solutions
              </span>
            </span>
          </a>

          {/* Desktop nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`nav-link whitespace-nowrap ${
                  activeSection === link.id ? 'is-active' : ''
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3 shrink-0">
            {timeStr && (
              <span className="hidden 2xl:inline-flex items-center gap-2 font-mono-tech text-[12px] text-[var(--ink-66)] mr-1">
                <span className="w-1.5 h-1.5 rounded-[1px] bg-[var(--accent)]" />
                India {timeStr}
              </span>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center gap-2 h-10 px-4 rounded-[2px] border border-[var(--rule-2)] bg-[var(--sheet)] text-[14px] font-medium text-[var(--ink)] hover:border-[var(--ink)] transition-colors cursor-pointer"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenInquiry}
              className="hidden sm:inline-flex btn-drs !min-h-[40px] !px-5 !text-[14px]"
            >
              Let&apos;s Talk
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen architectural overlay drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!menuOpen}
      >
        <div
          className="absolute inset-0 bg-[var(--ground)] flex flex-col justify-between pt-24 pb-8 px-[var(--gut)] overflow-y-auto"
          style={{
            transform: menuOpen ? 'translateY(0)' : 'translateY(-16px)',
            transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div>
            <div className="font-mono-tech text-[12px] text-[var(--ink-66)] pb-4 border-b border-[var(--rule)] flex items-center justify-between">
              <span>Navigation Index</span>
              <span>01 to 0{NAV_LINKS.length}</span>
            </div>
            <nav className="flex flex-col">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="flex items-center justify-between py-4 border-b border-[var(--rule)] text-[var(--ink)] no-underline group"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono-tech text-[12px] text-[var(--accent)]">
                      0{idx + 1}
                    </span>
                    <span className="font-display text-[28px] sm:text-[32px] font-medium tracking-[-0.03em] leading-none group-hover:translate-x-1 transition-transform">
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="text-[var(--ink-66)] group-hover:text-[var(--accent)] transition-colors"
                  />
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-8 space-y-5">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                onOpenInquiry()
              }}
              className="btn-drs w-full !min-h-[50px]"
            >
              Discuss Your Project
            </button>
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[12px] text-[var(--ink-66)]">
              <a href={BRAND.phoneHref} className="hover:text-[var(--ink)] no-underline text-inherit">
                {BRAND.phone}
              </a>
              <a href={BRAND.emailHref} className="hover:text-[var(--ink)] no-underline text-inherit">
                {BRAND.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
