import { useState } from 'react'
import {
  Zap,
  BatteryCharging,
  Power,
  BatteryFull,
  Battery,
  Wind,
  Shield,
  Server,
  Flame,
  Gauge,
  Briefcase,
  FolderKanban,
  ArrowUpRight,
} from 'lucide-react'
import {
  OFFERINGS,
  CORE_FOCUS_AREAS,
  SMART_SOLUTIONS_VALUES,
  type OfferingItem,
} from '../data/drsData'

const OFFERING_ICONS = {
  Zap,
  BatteryCharging,
  Power,
  BatteryFull,
  Battery,
  Wind,
  Shield,
  Server,
  Flame,
  Gauge,
  Briefcase,
  FolderKanban,
}

interface SmartSolutionsSectionProps {
  onOpenInquiry: () => void
}

export function SmartSolutionsSection({ onOpenInquiry }: SmartSolutionsSectionProps) {
  const [activeId, setActiveId] = useState<string>(OFFERINGS[0].id)
  const active: OfferingItem =
    OFFERINGS.find((o) => o.id === activeId) ?? OFFERINGS[0]
  const ActiveIcon = OFFERING_ICONS[active.iconName]

  return (
    <section id="smart-solutions" className="sec-pad bg-[var(--ground)]">
      <div className="container-drs">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-16">
          <div className="lg:col-span-3">
            <span className="eyebrow">Section 08 · Smart Solutions</span>
            <p className="font-mono-tech text-[12px] text-[var(--ink-66)] mt-3">
              Technology &amp; Infrastructure<br />12 Specialized Offerings
            </p>
          </div>
          <div className="lg:col-span-9 reveal-up">
            <h2 className="h-section text-[var(--ink)] m-0">
              Powering Infrastructure.{' '}
              <span className="text-[var(--ink-40)]">Delivering Reliability.</span>
            </h2>
          </div>
        </div>

        {/* 4 Core Focus Areas ribbon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--rule-2)] mb-16">
          {CORE_FOCUS_AREAS.map((area) => (
            <div
              key={area.number}
              className="p-5 sm:p-6 border-r border-b border-[var(--rule-2)] bg-[var(--sheet)] flex flex-col justify-between gap-4"
            >
              <span className="font-mono-tech text-[12px] text-[var(--accent)] font-medium">
                Focus {area.number}
              </span>
              <span className="font-display text-[17px] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--ink)]">
                {area.title}
              </span>
            </div>
          ))}
        </div>

        {/* Signature Drawbore layout: Sticky preview stage + 12-row interactive ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky photographic & technical preview panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 border border-[var(--rule-2)] bg-[var(--sheet)] overflow-hidden">
            <div className="relative aspect-[16/10] bg-[var(--shade)] overflow-hidden">
              <img
                key={active.id}
                src={active.image}
                alt={active.imageAlt}
                className="w-full h-full object-cover photo-draft transition-all duration-700"
              />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="px-3 py-1.5 bg-[var(--ground)]/92 backdrop-blur-sm border border-[var(--rule-2)] font-mono-tech text-[11px] text-[var(--ink)]">
                  Offering {active.number} / 12
                </span>
                <span className="px-3 py-1.5 bg-[var(--accent)] font-mono-tech text-[11px] text-[var(--accent-ink)]">
                  {active.category}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 bg-[var(--ink)] text-[var(--ground)] flex items-center justify-center shrink-0">
                  <ActiveIcon size={20} />
                </span>
                <div>
                  <h3 className="font-display text-[23px] sm:text-[26px] font-medium tracking-[-0.03em] leading-[1.1] text-[var(--ink)] m-0">
                    {active.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.58] text-[var(--ink-66)] mt-2.5 mb-0">
                    {active.summary}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[var(--rule)]">
                <div className="font-mono-tech text-[11.5px] text-[var(--ink-66)] mb-3">
                  Representative scope:
                </div>
                <ul className="space-y-2 list-none p-0 m-0">
                  {active.scope.map((line) => (
                    <li
                      key={line}
                      className="flex items-center gap-2.5 text-[14px] text-[var(--ink-80)]"
                    >
                      <span className="w-1.5 h-1.5 bg-[var(--accent)] shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-[var(--rule)] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={onOpenInquiry}
                  className="btn-drs !min-h-[42px] !px-5 !text-[14px] group"
                >
                  <span>Request Scope</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
                <span className="font-mono-tech text-[11px] text-[var(--ink-66)]">
                  Pan-India Delivery
                </span>
              </div>
            </div>
          </div>

          {/* Right 7 cols: Interactive 12-item architectural ledger */}
          <div className="lg:col-span-7 border-t border-[var(--rule-2)]">
            {OFFERINGS.map((item) => {
              const Icon = OFFERING_ICONS[item.iconName]
              const isSelected = item.id === active.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  onMouseEnter={() => setActiveId(item.id)}
                  className={`w-full text-left border-b border-[var(--rule)] px-4 sm:px-5 py-4 sm:py-5 flex items-center gap-4 transition-all duration-250 cursor-pointer group ${
                    isSelected
                      ? 'bg-[var(--sheet)] border-l-4 border-l-[var(--accent)]'
                      : 'bg-transparent hover:bg-[var(--sheet)]/65 border-l-4 border-l-transparent'
                  }`}
                >
                  <span
                    className={`font-mono-tech text-[12px] w-7 shrink-0 ${
                      isSelected ? 'text-[var(--accent)] font-medium' : 'text-[var(--ink-66)]'
                    }`}
                  >
                    {item.number}
                  </span>

                  <span
                    className={`w-9 h-9 border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isSelected
                        ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-ink)] scale-105'
                        : 'bg-[var(--sheet)] border-[var(--rule-2)] text-[var(--ink)] group-hover:-translate-y-0.5'
                    }`}
                  >
                    <Icon size={16} />
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-display text-[17px] sm:text-[19px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                        {item.title}
                      </span>
                      <span className="hidden sm:inline font-mono-tech text-[11px] text-[var(--ink-66)]">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={16}
                    className={`shrink-0 transition-all duration-250 ${
                      isSelected
                        ? 'text-[var(--accent)] translate-x-0.5 -translate-y-0.5'
                        : 'text-[var(--ink-40)] group-hover:text-[var(--ink)]'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* Core Values strip from Page 8 */}
        <div className="mt-20 pt-12 border-t border-[var(--rule-2)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10 items-end">
            <div className="lg:col-span-5">
              <span className="eyebrow">Our Approach &amp; Core Values</span>
              <h3 className="font-display text-[26px] sm:text-[34px] font-medium tracking-[-0.03em] leading-[1.1] mt-3 m-0">
                Continuous improvement backed by quality management.
              </h3>
            </div>
            <div className="lg:col-span-7">
              <p className="text-[15.5px] leading-[1.6] text-[var(--ink-66)] m-0 max-w-[42rem]">
                Our goal is to maximize value for our clients while maintaining operational excellence across every engagement.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--rule)]">
            {SMART_SOLUTIONS_VALUES.map((val) => (
              <div
                key={val.number}
                className="p-6 border-r border-b border-[var(--rule)] bg-[var(--sheet)]/65 hover:bg-[var(--sheet)] transition-colors"
              >
                <span className="font-mono-tech text-[11.5px] text-[var(--accent)]">
                  {val.number}
                </span>
                <h4 className="font-display text-[18px] font-medium tracking-[-0.02em] text-[var(--ink)] mt-2 mb-1.5">
                  {val.title}
                </h4>
                <p className="text-[13.5px] leading-[1.55] text-[var(--ink-66)] m-0">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
