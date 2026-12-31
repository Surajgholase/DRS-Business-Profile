import { useState } from 'react'
import { CLIENT_LOGOS } from '../data/drsData'

export function ClientsSection() {
  const [showGrid, setShowGrid] = useState(false)
  const rowOne = CLIENT_LOGOS.slice(0, 11)
  const rowTwo = CLIENT_LOGOS.slice(11)

  return (
    <section
      id="clients"
      className="sec-pad bg-[var(--ground)] border-t border-[var(--rule)] overflow-hidden"
    >
      <div className="container-drs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-3">
            <span className="eyebrow">Section 10 · Our Esteemed Customers</span>
            <p className="font-mono-tech text-[12px] text-[var(--ink-66)] mt-3">
              21 Organizations<br />Sourced from DRS Profile
            </p>
          </div>
          <div className="lg:col-span-6 reveal-up">
            <h2 className="h-section text-[var(--ink)] m-0">
              Trusted by Leading{' '}
              <span className="text-[var(--ink-40)]">Enterprises.</span>
            </h2>
          </div>
          <div className="lg:col-span-3 lg:text-right">
            <button
              type="button"
              onClick={() => setShowGrid((prev) => !prev)}
              className="btn-drs btn-drs-ghost !min-h-[42px] !px-5 !text-[13.5px]"
            >
              {showGrid ? 'Switch to Marquee' : 'View All 21 Logos'}
            </button>
          </div>
        </div>
      </div>

      {!showGrid ? (
        <div className="marquee-wrap border-y border-[var(--rule-2)] bg-[var(--sheet)]">
          {/* Row 1 */}
          <div className="overflow-hidden border-b border-[var(--rule)]">
            <div className="marquee-track">
              {[...rowOne, ...rowOne].map((client, idx) => (
                <div
                  key={`r1-${client.name}-${idx}`}
                  className="logo-tile w-[210px] sm:w-[240px] h-[112px] sm:h-[124px] px-7 py-5 flex items-center justify-center shrink-0"
                  title={client.name}
                >
                  <img
                    src={client.file}
                    alt={`${client.name} logo`}
                    loading="lazy"
                    className="max-h-[60px] max-w-[165px] w-auto h-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 (reverse direction) */}
          <div className="overflow-hidden">
            <div className="marquee-track-slow">
              {[...rowTwo, ...rowTwo].map((client, idx) => (
                <div
                  key={`r2-${client.name}-${idx}`}
                  className="logo-tile w-[210px] sm:w-[240px] h-[112px] sm:h-[124px] px-7 py-5 flex items-center justify-center shrink-0"
                  title={client.name}
                >
                  <img
                    src={client.file}
                    alt={`${client.name} logo`}
                    loading="lazy"
                    className="max-h-[60px] max-w-[165px] w-auto h-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="container-drs">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 border-t border-l border-[var(--rule-2)] bg-[var(--sheet)]">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client.name}
                className="logo-tile h-[126px] px-5 py-4 flex flex-col items-center justify-center gap-2"
                title={client.name}
              >
                <img
                  src={client.file}
                  alt={`${client.name} logo`}
                  loading="lazy"
                  className="max-h-[54px] max-w-full w-auto h-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="container-drs mt-6 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[11.5px] text-[var(--ink-66)]">
        <span>Hover any logo to view full brand color · Pause on hover enabled</span>
        <span>All original logos preserved with aspect ratio</span>
      </div>
    </section>
  )
}
