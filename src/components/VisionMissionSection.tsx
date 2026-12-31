import { VISION_MISSION } from '../data/drsData'

export function VisionMissionSection() {
  return (
    <section
      id="vision-mission"
      className="bg-[var(--sheet)] border-y border-[var(--rule)] overflow-hidden"
    >
      <div className="container-drs">
        <div className="grid grid-cols-1 lg:grid-cols-2 relative">
          {/* Vertical architectural separator rule on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-[var(--rule-2)]"
          />

          {/* VISION */}
          <div className="py-20 lg:py-28 lg:pr-14 xl:pr-20 border-b lg:border-b-0 border-[var(--rule)] flex flex-col justify-between gap-10 reveal-up">
            <div className="flex items-center justify-between">
              <span className="eyebrow">Section 03A · Direction</span>
              <span className="font-mono-tech text-[12px] text-[var(--ink-66)]">01</span>
            </div>

            <div>
              <h2 className="h-section text-[var(--ink)] m-0">
                Our <span className="text-[var(--accent)]">Vision</span>
              </h2>
              <blockquote className="mt-8 m-0 font-display text-[22px] sm:text-[26px] xl:text-[29px] font-normal leading-[1.32] tracking-[-0.025em] text-[var(--ink)]">
                &ldquo;{VISION_MISSION.vision}&rdquo;
              </blockquote>
            </div>

            <div className="pt-6 border-t border-[var(--rule)] flex items-center justify-between font-mono-tech text-[12px] text-[var(--ink-66)]">
              <span>Intelligent · Sustainable · Multi-Industry</span>
              <span>DRS Group</span>
            </div>
          </div>

          {/* MISSION */}
          <div className="py-20 lg:py-28 lg:pl-14 xl:pl-20 flex flex-col justify-between gap-10 reveal-up">
            <div className="flex items-center justify-between">
              <span className="eyebrow">Section 03B · Execution</span>
              <span className="font-mono-tech text-[12px] text-[var(--ink-66)]">02</span>
            </div>

            <div>
              <h2 className="h-section text-[var(--ink)] m-0">
                Our <span className="text-[var(--ink-40)]">Mission</span>
              </h2>
              <blockquote className="mt-8 m-0 font-display text-[22px] sm:text-[26px] xl:text-[29px] font-normal leading-[1.32] tracking-[-0.025em] text-[var(--ink-80)]">
                &ldquo;{VISION_MISSION.mission}&rdquo;
              </blockquote>
            </div>

            <div className="pt-6 border-t border-[var(--rule)] flex items-center justify-between font-mono-tech text-[12px] text-[var(--ink-66)]">
              <span>Client-Centric · Proven · Continuous</span>
              <span>DRS Group</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
