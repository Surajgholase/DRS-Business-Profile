import { BRAND, COMMITMENTS, WHY_CHOOSE_SOLUTIONS } from '../data/drsData'

export function WhyChooseSection() {
  return (
    <section
      id="why-drs"
      className="sec-pad bg-[var(--sheet)] border-t border-[var(--rule)]"
    >
      <div className="container-drs">
        {/* Split header + genuine PDF page 16 strategy workshop photograph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
          <div className="lg:col-span-7 reveal-up">
            <span className="eyebrow">Section 09 · Why Choose DRS Smart Solutions</span>
            <h2 className="h-section text-[var(--ink)] mt-4 mb-0">
              Engineering Expertise.{' '}
              <span className="text-[var(--accent)]">Pan-India Execution.</span>
            </h2>
            <p className="text-[16px] leading-[1.6] text-[var(--ink-66)] mt-5 max-w-[38rem]">
              From day-one diagnostic benchmarking to proactive, zero-downtime engineering support, our trained teams turn complex multi-site operations into dependable systems.
            </p>

            {/* 6 Strengths architectural ledger */}
            <div className="mt-10 border-t border-[var(--rule-2)]">
              {WHY_CHOOSE_SOLUTIONS.map((item) => (
                <div
                  key={item.number}
                  className="py-5 border-b border-[var(--rule)] flex items-start gap-5 group"
                >
                  <span className="font-mono-tech text-[12.5px] font-medium text-[var(--accent)] pt-0.5 shrink-0">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-display text-[18px] sm:text-[20px] font-medium tracking-[-0.02em] leading-[1.22] text-[var(--ink)] m-0 group-hover:text-[var(--accent)] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[1.55] text-[var(--ink-66)] mt-1.5 mb-0">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Authentic DRS workshop photo + 5 Commitments */}
          <div className="lg:col-span-5 space-y-8">
            <div className="border border-[var(--rule-2)] bg-[var(--ground)] overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={BRAND.teamPhoto}
                  alt="DRS Group team reviewing engineering and operational strategy"
                  loading="lazy"
                  className="w-full h-full object-cover object-top photo-draft"
                />
              </div>
              <div className="px-5 py-3.5 border-t border-[var(--rule)] flex items-center justify-between font-mono-tech text-[11.5px] text-[var(--ink-66)]">
                <span>On-Ground Strategy &amp; Governance</span>
                <span>DRS Profile</span>
              </div>
            </div>

            <div className="border border-[var(--rule-2)] bg-[var(--ink)] text-[var(--night-ink)] p-7 sm:p-8">
              <div className="font-mono-tech text-[12px] text-[var(--accent)] mb-4">
                Our 5-Point Commitment
              </div>
              <ol className="space-y-3.5 list-none p-0 m-0">
                {COMMITMENTS.map((c) => (
                  <li
                    key={c.number}
                    className="flex items-start gap-3.5 pb-3.5 last:pb-0 border-b last:border-b-0 border-[var(--night-rule)]"
                  >
                    <span className="font-mono-tech text-[11.5px] text-[var(--night-66)] pt-0.5 shrink-0">
                      {c.number}
                    </span>
                    <span className="text-[14.5px] leading-[1.45] text-[var(--night-ink)]">
                      {c.title}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
