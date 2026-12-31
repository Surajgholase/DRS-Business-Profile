import { ArrowRight } from 'lucide-react'
import { STRATEGY_RESULTS } from '../data/drsData'

export function WhyPartnerSection() {
  return (
    <section
      id="why-partner"
      className="sec-pad bg-[var(--sheet)] border-t border-[var(--rule)]"
    >
      <div className="container-drs">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-16">
          <div className="lg:col-span-3">
            <span className="eyebrow">Section 05 · Why Partner With Us</span>
          </div>
          <div className="lg:col-span-9 reveal-up">
            <h2 className="h-section text-[var(--ink)] m-0">
              From Strategy{' '}
              <span className="text-[var(--accent)]">to Measurable Result.</span>
            </h2>
          </div>
        </div>

        {/* Column headers bar */}
        <div className="hidden md:grid grid-cols-12 border-t border-b border-[var(--ink)] py-3.5 font-mono-tech text-[12px] font-medium uppercase tracking-[0.04em]">
          <div className="col-span-1 text-[var(--ink-66)]">No.</div>
          <div className="col-span-5 text-[var(--ink)]">Strategy</div>
          <div className="col-span-1 text-center text-[var(--accent)]">→</div>
          <div className="col-span-5 text-[var(--accent)]">Result Delivered</div>
        </div>

        {/* Strategy → Result animated drafting bands */}
        <div className="divide-y divide-[var(--rule-2)] border-b border-[var(--rule-2)]">
          {STRATEGY_RESULTS.map((row) => (
            <div
              key={row.number}
              className="strategy-row group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-0 py-7 md:py-9 items-center transition-colors duration-300 hover:bg-[var(--ground)]/70 px-2 md:px-0"
            >
              <div className="md:col-span-1 font-mono-tech text-[13px] font-medium text-[var(--accent)]">
                {row.number}
              </div>

              <div className="md:col-span-5 md:pr-6">
                <h3 className="font-display text-[20px] sm:text-[23px] font-medium tracking-[-0.025em] leading-[1.15] text-[var(--ink)] m-0">
                  {row.strategy}
                </h3>
                <p className="text-[14px] text-[var(--ink-66)] mt-1.5 mb-0 leading-[1.5]">
                  {row.detail}
                </p>
              </div>

              {/* Animated SVG drafting arrow */}
              <div className="hidden md:flex md:col-span-1 items-center justify-center">
                <span className="w-10 h-10 rounded-[2px] border border-[var(--rule-2)] flex items-center justify-center transition-colors duration-200 group-hover:bg-[var(--accent)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent-ink)]">
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </span>
              </div>

              <div className="md:col-span-5 md:pl-8 flex items-center gap-3">
                <span className="md:hidden font-mono-tech text-[11px] text-[var(--accent)] uppercase">
                  Result →
                </span>
                <p className="font-display text-[19px] sm:text-[22px] font-medium tracking-[-0.02em] leading-[1.2] text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors m-0">
                  {row.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
