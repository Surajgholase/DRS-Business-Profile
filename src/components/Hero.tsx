import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { DIVISIONS } from '../data/drsData'
import { HeroCanvas } from './HeroCanvas'

interface HeroProps {
  onNavigate: (href: string) => void
  onOpenInquiry: () => void
}

export function Hero({ onNavigate, onOpenInquiry }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen min-h-[100svh] w-full flex flex-col justify-between bg-[var(--ground)] overflow-hidden pt-20"
    >
      {/* 12-column split: text left, static architectural blueprint right */}
      <div className="container-drs relative z-10 flex-1 flex items-center py-8 lg:py-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-6">
            <div className="mb-6">
              <span className="eyebrow">
                DRS Group of Companies · Consultancy, Engineering &amp; CSR
              </span>
            </div>

            <h1 className="h-hero text-[var(--ink)] m-0">
              <span className="block">Facilities Consulting.</span>
              <span className="block">Engineering Services.</span>
              <span className="block text-[var(--ink-40)]">
                Verified Cost Control.
              </span>
            </h1>

            <p className="mt-6 text-[17px] sm:text-[18.5px] leading-[1.52] text-[var(--ink-80)] max-w-[34rem] font-normal">
              DRS Group standardizes facilities management, optimizes OPEX and CAPEX spend,
              and maintains electrical, UPS, HVAC, fire, and security infrastructure for
              banks, data centres, and corporate offices across India.
            </p>

            {/* Square-cut architectural CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#story"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate('#story')
                }}
                className="btn-drs !min-h-[48px] !px-6 group"
              >
                <span>View HVAC Breakdown</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
              <button
                type="button"
                onClick={onOpenInquiry}
                className="btn-drs btn-drs-ghost !min-h-[48px] !px-6"
              >
                Discuss Your Scope
              </button>
            </div>

            {/* Three division links */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 border-t border-l border-[var(--rule)] bg-[var(--ground)]">
              {DIVISIONS.map((div) => (
                <a
                  key={div.id}
                  href={div.targetId}
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate(div.targetId)
                  }}
                  className="group p-4 border-r border-b border-[var(--rule)] flex flex-col justify-between gap-3 no-underline text-[var(--ink)] hover:bg-[var(--sheet)] transition-colors duration-200"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] text-[var(--accent)] font-medium">
                      {div.index}
                    </span>
                    <ArrowDownRight
                      size={15}
                      className="text-[var(--ink-66)] group-hover:text-[var(--accent)] transition-colors"
                    />
                  </div>
                  <div>
                    <div className="text-[13px] font-medium leading-[1.2] tracking-[-0.01em] uppercase">
                      {div.shortName}
                    </div>
                    <div className="font-mono-tech text-[11px] text-[var(--ink-66)] mt-1">
                      {div.metricLabel}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-[320px] sm:h-[400px] lg:h-[540px] xl:h-[580px] w-full">
              <HeroCanvas />
            </div>
          </div>
        </div>
      </div>

      {/* Technical footer rail */}
      <div className="relative z-10 border-t border-[var(--rule)] bg-[var(--ground)]">
        <div className="container-drs py-4 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[12px] text-[var(--ink-66)]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <span>Architecture: DRS 3-division operating model</span>
            <span className="hidden md:inline text-[var(--ink-40)]">|</span>
            <span className="hidden md:inline">Zero-additional-cost consultancy model</span>
          </div>
          <div className="flex items-center gap-6">
            <span>Pan-India Network</span>
            <span className="text-[var(--ink)] font-medium">01 / 13</span>
          </div>
        </div>
      </div>
    </section>
  )
}
