import { CASE_STUDIES } from '../data/drsData'

export function CaseStudiesSection() {
  return (
    <section
      id="results"
      className="sec-pad bg-[var(--sheet)] border-y border-[var(--rule)]"
    >
      <div className="container-drs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-16">
          <div className="lg:col-span-3">
            <span className="eyebrow">Section 07 · Client Results</span>
            <p className="font-mono-tech text-[12px] text-[var(--ink-66)] mt-3">
              Company Profile Case Studies<br />01 to 04 (Anonymized)
            </p>
          </div>
          <div className="lg:col-span-9">
            <h2 className="h-section text-[var(--ink)] m-0">
              Reported Outcomes.{' '}
              <span className="text-[var(--accent)]">Documented Figures.</span>
            </h2>
          </div>
        </div>

        {/* Hairline grid of 4 documented PDF case studies (no rolling fake counters) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border-t border-l border-[var(--rule-2)]">
          {CASE_STUDIES.map((cs) => {
            const barWidth = `${Math.min(100, (cs.reductionPct / 35) * 100)}%`
            const formatted =
              cs.savingsNumeric % 1 === 0 ? `${cs.savingsNumeric}` : cs.savingsNumeric.toFixed(1)

            return (
              <article
                key={cs.id}
                className="p-7 sm:p-10 xl:p-12 border-r border-b border-[var(--rule-2)] bg-[var(--sheet)] hover:bg-white transition-colors duration-200 flex flex-col justify-between gap-10"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[var(--rule)]">
                    <span className="font-mono-tech text-[12px] text-[var(--accent)] font-medium">
                      Case Study {cs.number} · {cs.category}
                    </span>
                    <span className="font-mono-tech text-[11.5px] px-2.5 py-1 border border-[var(--rule-2)] bg-[var(--ground)] text-[var(--ink-80)]">
                      {cs.clientType}
                    </span>
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
                    <div className="min-w-0">
                      <div className="stat-giant text-[var(--ink)] flex items-baseline gap-1.5 whitespace-nowrap">
                        <span className="text-[var(--accent)] text-[0.65em] font-medium">
                          {cs.savingsPrefix}
                        </span>
                        <span>{formatted}</span>
                        <span className="text-[0.38em] font-medium tracking-[-0.02em] text-[var(--ink-66)] ml-1">
                          {cs.savingsUnit}
                        </span>
                      </div>
                      <div className="font-mono-tech text-[12px] text-[var(--ink-66)] mt-2">
                        Reported annual savings · Baseline: {cs.baselineSpend}
                      </div>
                    </div>

                    <div className="text-left sm:text-right shrink-0 whitespace-nowrap">
                      <div className="font-display text-[28px] sm:text-[34px] font-medium tracking-[-0.03em] text-[var(--accent)] leading-none">
                        {cs.reductionDisplay}
                      </div>
                      <div className="font-mono-tech text-[11px] text-[var(--ink-66)] mt-1">
                        cost reduction
                      </div>
                    </div>
                  </div>

                  <div className="mt-7">
                    <div className="flex justify-between font-mono-tech text-[11px] text-[var(--ink-66)] mb-2">
                      <span>0%</span>
                      <span>Reduction vs. baseline ({cs.reductionDisplay})</span>
                      <span>35%</span>
                    </div>
                    <div className="h-2.5 w-full bg-[var(--shade)] relative overflow-hidden">
                      <div
                        className="h-full bg-[var(--accent)]"
                        style={{ width: barWidth }}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-[22px] sm:text-[25px] font-medium tracking-[-0.025em] leading-[1.15] text-[var(--ink)] m-0">
                    {cs.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-[var(--ink-80)] m-0">
                    {cs.description}
                  </p>
                  <p className="text-[14px] leading-[1.6] text-[var(--ink-66)] m-0">
                    {cs.intervention}
                  </p>
                </div>
              </article>
            )
          })}
        </div>

        {/* Comparative bar ledger */}
        <div className="mt-12 p-6 sm:p-8 border border-[var(--rule-2)] bg-[var(--ground)]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <span className="font-mono-tech text-[12px] text-[var(--ink)] font-medium">
              Reported Cost Reduction Comparison (% saved vs. baseline)
            </span>
            <span className="font-mono-tech text-[11px] text-[var(--ink-66)]">
              Client identities kept anonymous per company profile
            </span>
          </div>

          <div className="space-y-4">
            {CASE_STUDIES.map((cs) => (
              <div
                key={cs.id}
                className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-center"
              >
                <div className="sm:col-span-4 font-mono-tech text-[12px] text-[var(--ink-80)] truncate">
                  {cs.number} · {cs.title}
                </div>
                <div className="sm:col-span-6 h-4 bg-[var(--sheet)] border border-[var(--rule)] relative overflow-hidden">
                  <div
                    className="h-full bg-[var(--ink)]"
                    style={{ width: `${(cs.reductionPct / 35) * 100}%` }}
                  />
                </div>
                <div className="sm:col-span-2 sm:text-right font-mono-tech text-[12px] text-[var(--accent)] font-medium">
                  {cs.reductionDisplay} ({cs.savingsPrefix}{cs.savingsNumeric} {cs.savingsUnit})
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 pt-4 border-t border-[var(--rule)] font-mono-tech text-[11.5px] text-[var(--ink-66)] m-0">
            Note: All figures above reflect historical, anonymized client engagements published in the DRS Group of Companies profile. Actual savings depend on site scope, baseline spend, and operating conditions, and are not guaranteed for every organization.
          </p>
        </div>
      </div>
    </section>
  )
}
