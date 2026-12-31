import { ArrowUpRight } from 'lucide-react'
import { SECTORS } from '../data/drsData'

interface IndustriesSectionProps {
  onOpenInquiry: () => void
}

export function IndustriesSection({ onOpenInquiry }: IndustriesSectionProps) {
  const [s1, s2, s3, s4] = SECTORS

  return (
    <section id="industries" className="sec-pad bg-[var(--ground)] border-t border-[var(--rule)]">
      <div className="container-drs">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 lg:mb-20">
          <div className="lg:col-span-3">
            <span className="eyebrow">Section 06 · Industries We Serve</span>
            <p className="font-mono-tech text-[12px] text-[var(--ink-66)] mt-3">
              04 Primary Sectors<br />Mission-critical environments
            </p>
          </div>
          <div className="lg:col-span-9 reveal-up">
            <h2 className="h-section text-[var(--ink)] m-0">
              Engineered for High-Uptime{' '}
              <span className="text-[var(--ink-40)]">Environments.</span>
            </h2>
          </div>
        </div>

        {/* Row 1: Asymmetric 7 / 5 editorial feature */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14 lg:mb-20 items-stretch">
          {/* Sector 01 wide architectural showcase */}
          <article className="lg:col-span-7 group flex flex-col justify-between border border-[var(--rule-2)] bg-[var(--sheet)] overflow-hidden reveal-up">
            <div className="relative overflow-hidden aspect-[16/10] bg-[var(--shade)]">
              <img
                src={s1.image}
                alt={s1.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover photo-draft group-hover:scale-[1.03]"
              />
              <span className="absolute top-4 left-4 px-3 py-1.5 bg-[var(--ground)]/92 backdrop-blur-sm border border-[var(--rule-2)] font-mono-tech text-[11px] text-[var(--ink)]">
                {s1.specLabel}
              </span>
            </div>
            <div className="p-7 sm:p-9 flex flex-col justify-between gap-6 flex-1">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono-tech text-[12.5px] text-[var(--accent)] font-medium">
                    Sector {s1.number}
                  </span>
                  <ArrowUpRight size={18} className="text-[var(--ink-40)] group-hover:text-[var(--accent)] transition-colors" />
                </div>
                <h3 className="font-display text-[26px] sm:text-[32px] font-medium tracking-[-0.03em] leading-[1.08] mt-3 m-0 text-[var(--ink)]">
                  {s1.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[var(--ink-66)] mt-3 mb-0 max-w-[38rem]">
                  {s1.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-5 border-t border-[var(--rule)]">
                {s1.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="font-mono-tech text-[11.5px] px-3 py-1.5 bg-[var(--ground)] border border-[var(--rule)] text-[var(--ink-80)]"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Sector 02 tall portrait-feel feature */}
          <article className="lg:col-span-5 group flex flex-col justify-between border border-[var(--rule-2)] bg-[var(--ink)] text-[var(--ground)] overflow-hidden reveal-up">
            <div className="relative overflow-hidden aspect-[4/3] lg:aspect-[5/4] bg-[#201c17]">
              <img
                src={s2.image}
                alt={s2.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover photo-draft group-hover:scale-[1.04]"
              />
              <span className="absolute top-4 left-4 px-3 py-1.5 bg-[var(--night)]/90 backdrop-blur-sm border border-[var(--night-rule)] font-mono-tech text-[11px] text-[var(--night-ink)]">
                {s2.specLabel}
              </span>
            </div>
            <div className="p-7 sm:p-9 flex flex-col justify-between gap-6 flex-1">
              <div>
                <span className="font-mono-tech text-[12.5px] text-[var(--accent)] font-medium">
                  Sector {s2.number}
                </span>
                <h3 className="font-display text-[25px] sm:text-[30px] font-medium tracking-[-0.03em] leading-[1.08] mt-3 m-0 text-[var(--night-ink)]">
                  {s2.title}
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-[var(--night-66)] mt-3 mb-0">
                  {s2.description}
                </p>
              </div>
              <ul className="space-y-2 pt-5 border-t border-[var(--night-rule)] list-none p-0 m-0 font-mono-tech text-[12px] text-[var(--on-ink-72)]">
                {s2.capabilities.map((cap) => (
                  <li key={cap} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-[var(--accent)] shrink-0" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        {/* Row 2: Reversed asymmetric 5 / 7 split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Sector 03 */}
          <article className="lg:col-span-5 group flex flex-col justify-between border border-[var(--rule-2)] bg-[var(--sheet)] overflow-hidden reveal-up">
            <div className="relative overflow-hidden aspect-[4/3] bg-[var(--shade)]">
              <img
                src={s3.image}
                alt={s3.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover photo-draft group-hover:scale-[1.04]"
              />
              <span className="absolute top-4 left-4 px-3 py-1.5 bg-[var(--ground)]/92 backdrop-blur-sm border border-[var(--rule-2)] font-mono-tech text-[11px] text-[var(--ink)]">
                {s3.specLabel}
              </span>
            </div>
            <div className="p-7 sm:p-9 flex flex-col justify-between gap-6 flex-1">
              <div>
                <span className="font-mono-tech text-[12.5px] text-[var(--accent)] font-medium">
                  Sector {s3.number}
                </span>
                <h3 className="font-display text-[25px] sm:text-[29px] font-medium tracking-[-0.03em] leading-[1.08] mt-3 m-0 text-[var(--ink)]">
                  {s3.title}
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-[var(--ink-66)] mt-3 mb-0">
                  {s3.description}
                </p>
              </div>
              <div className="pt-5 border-t border-[var(--rule)] flex flex-col gap-2 font-mono-tech text-[12px] text-[var(--ink-80)]">
                {s3.capabilities.map((cap) => (
                  <div key={cap} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 bg-[var(--accent)] shrink-0" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Sector 04 */}
          <article className="lg:col-span-7 group flex flex-col justify-between border border-[var(--rule-2)] bg-[var(--sheet)] overflow-hidden reveal-up">
            <div className="relative overflow-hidden aspect-[16/10] bg-[var(--shade)]">
              <img
                src={s4.image}
                alt={s4.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover photo-draft group-hover:scale-[1.03]"
              />
              <span className="absolute top-4 left-4 px-3 py-1.5 bg-[var(--ground)]/92 backdrop-blur-sm border border-[var(--rule-2)] font-mono-tech text-[11px] text-[var(--ink)]">
                {s4.specLabel}
              </span>
            </div>
            <div className="p-7 sm:p-9 flex flex-col justify-between gap-6 flex-1">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono-tech text-[12.5px] text-[var(--accent)] font-medium">
                    Sector {s4.number}
                  </span>
                  <button
                    type="button"
                    onClick={onOpenInquiry}
                    className="font-mono-tech text-[11.5px] text-[var(--ink-66)] hover:text-[var(--accent)] transition-colors bg-transparent border-0 p-0 cursor-pointer underline underline-offset-4"
                  >
                    Discuss your sector →
                  </button>
                </div>
                <h3 className="font-display text-[26px] sm:text-[32px] font-medium tracking-[-0.03em] leading-[1.08] mt-3 m-0 text-[var(--ink)]">
                  {s4.title}
                </h3>
                <p className="text-[15px] leading-[1.6] text-[var(--ink-66)] mt-3 mb-0 max-w-[38rem]">
                  {s4.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-5 border-t border-[var(--rule)]">
                {s4.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="font-mono-tech text-[11.5px] px-3 py-1.5 bg-[var(--ground)] border border-[var(--rule)] text-[var(--ink-80)]"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
