import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ScrollVideoStory } from './components/ScrollVideoStory'
import { AboutSection } from './components/AboutSection'
import { VisionMissionSection } from './components/VisionMissionSection'
import { ConsultancySection } from './components/ConsultancySection'
import { WhyPartnerSection } from './components/WhyPartnerSection'
import { IndustriesSection } from './components/IndustriesSection'
import { CaseStudiesSection } from './components/CaseStudiesSection'
import { SmartSolutionsSection } from './components/SmartSolutionsSection'
import { WhyChooseSection } from './components/WhyChooseSection'
import { ClientsSection } from './components/ClientsSection'
import { FoundationSection } from './components/FoundationSection'
import { ContactFooterSection } from './components/ContactFooterSection'
import { InquiryModal } from './components/InquiryModal'
import { WhatsAppButton } from './components/WhatsAppButton'
import { LegalPage } from './pages/LegalPage'

gsap.registerPlugin(ScrollTrigger)

const SECTION_IDS = [
  'home',
  'story',
  'about',
  'consultancy',
  'industries',
  'smart-solutions',
  'clients',
  'foundation',
  'contact',
]

function getRoute(): 'home' | 'privacy' | 'terms' {
  const p = window.location.pathname.replace(/\/+$/, '')
  if (p === '/privacy-policy') return 'privacy'
  if (p === '/terms-and-conditions') return 'terms'
  return 'home'
}

export function App() {
  const progressBarRef = useRef<HTMLDivElement | null>(null)
  const [route, setRoute] = useState<'home' | 'privacy' | 'terms'>(getRoute)
  const [activeSection, setActiveSection] = useState<string>('home')
  const [inquiryOpen, setInquiryOpen] = useState(false)

  useEffect(() => {
    const onPop = () => {
      setRoute(getRoute())
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const openLegal = (path: '/privacy-policy' | '/terms-and-conditions') => {
    window.history.pushState({}, '', path)
    setRoute(path === '/privacy-policy' ? 'privacy' : 'terms')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const goHome = () => {
    window.history.pushState({}, '', '/')
    setRoute('home')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const handleNavigate = (href: string) => {
    const id = href.replace('#', '')
    const target = document.getElementById(id)
    if (!target) return
    const top = target.getBoundingClientRect().top + window.scrollY - 64
    window.scrollTo({ top, behavior: 'smooth' })
  }

  useEffect(() => {
    if (route !== 'home') return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Subtle top scroll progress line
    const updateProgress = () => {
      if (!progressBarRef.current) return
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0
      progressBarRef.current.style.transform = `scaleX(${ratio})`
    }
    window.addEventListener('scroll', updateProgress, { passive: true })
    updateProgress()

    // Restrained ScrollTrigger fades only (no heavy blocking preloader or gimmicky bounces)
    const ctx = gsap.context(() => {
      if (prefersReduced) return
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        )
      })
    })

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => {
      ctx.revert()
      observer.disconnect()
      window.removeEventListener('scroll', updateProgress)
    }
  }, [route])

  if (route === 'privacy') {
    return <LegalPage type="privacy" onBackHome={goHome} />
  }

  if (route === 'terms') {
    return <LegalPage type="terms" onBackHome={goHome} />
  }

  return (
    <div className="min-h-screen bg-[var(--ground)] text-[var(--ink)] relative">
      <div className="grain-overlay" aria-hidden="true" />

      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[70] pointer-events-none"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full bg-[var(--accent)] origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenInquiry={() => setInquiryOpen(true)}
      />

      <main>
        <Hero
          onNavigate={handleNavigate}
          onOpenInquiry={() => setInquiryOpen(true)}
        />
        <ScrollVideoStory />
        <AboutSection onNavigate={handleNavigate} />
        <VisionMissionSection />
        <ConsultancySection />
        <WhyPartnerSection />
        <IndustriesSection onOpenInquiry={() => setInquiryOpen(true)} />
        <CaseStudiesSection />
        <SmartSolutionsSection onOpenInquiry={() => setInquiryOpen(true)} />
        <WhyChooseSection />
        <ClientsSection />
        <FoundationSection />
        <ContactFooterSection onNavigate={handleNavigate} onOpenLegal={openLegal} />
      </main>

      <InquiryModal open={inquiryOpen} onClose={() => setInquiryOpen(false)} />
      <WhatsAppButton />
    </div>
  )
}

export default App
