import { useState } from 'react'
import {
  Cpu,
  ShieldCheck,
  TrendingUp,
  Zap,
  GitBranch,
  Building2,
  SlidersHorizontal,
  ArrowUpRight,
} from 'lucide-react'
import { CORE_COMPETENCIES, VALUE_PROPOSITIONS, type CompetencyItem } from '../data/drsData'

const ICON_MAP = {
  Cpu,
  ShieldCheck,
  TrendingUp,
  Zap,
  GitBranch,
  Building2,
  SlidersHorizontal,
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function describeArcWedge(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startAngle: number,
  endAngle: number
) {
  const oStart = polarToCartesian(cx, cy, outerR, endAngle)
  const oEnd = polarToCartesian(cx, cy, outerR, startAngle)
  const iStart = polarToCartesian(cx, cy, innerR, endAngle)
  const iEnd = polarToCartesian(cx, cy, innerR, startAngle)
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1'
  return [
    `M ${oStart.x} ${oStart.y}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 0 ${oEnd.x} ${oEnd.y}`,
    `L ${iEnd.x} ${iEnd.y}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 1 ${iStart.x} ${iStart.y}`,
    'Z',
  ].join(' ')
}

export function ConsultancySection() {
  const [selectedId, setSelectedId] = useState<string>(CORE_COMPETENCIES[0].id)
  const active: CompetencyItem =
    CORE_COMPETENCIES.find((c) => c.id === selectedId) ?? CORE_COMPETENCIES[0]
  const ActiveIcon = ICON_MAP[active.iconName]
  const segAngle = 360 / CORE_COMPETENCIES.length

  return (
    <section id="consultancy" className="sec-pad bg-[var(--ground)]">
      <div className="container-drs">
        {/* Section header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-3">
            <span className="eyebrow">Section 04 · Consultancy</span>
            <p className="font-mono-tech text-[12px] text-[var(--ink-66)] mt-3">
              DRS Consultancy Services<br />07 Core Competencies
            </p>
          </div>
          <div className="lg:col-span-6 reveal-up">
            <h2 className="h-section text-[var(--ink)] m-0">
              Transforming Operations.{' '}
              <span className="text-[var(--ink-40)]">Optimizing Performance.</span>
            </h2>
          </div>
          <div className="lg:col-span-3 lg:text-right">
            <span className="inline-flex items-center gap-2 px-3.5 py-2 border border-[var(--accent-50)] bg-[var(--accent-08)] font-mono-tech text-[11.5px] text-[var(--accent)]">
              Zero-Additional-Cost Model
            </span>
          </div>
        </div>

        {/* Drawbore sticky blueprint + interactive 7-competency ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky radial architectural wheel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 border border-[var(--rule-2)] bg-[var(--sheet)] p-6 sm:p-8">
            <div className="flex items-center justify-between font-mono-tech text-[11.5px] text-[var(--ink-66)] mb-5">
              <span>Competency Wheel · 01 to 07</span>
              <span className="text-[var(--accent)]">{active.tag}</span>
            </div>

            <div className="relative max-w-[340px] mx-auto">
              <svg viewBox="0 0 360 360" className="w-full h-auto" role="img" aria-label="Seven core competencies radial diagram">
                <circle cx="180" cy="180" r="168" fill="none" stroke="rgba(20,18,15,0.12)" strokeDasharray="3 5" />
                {CORE_COMPETENCIES.map((comp, idx) => {
                  const start = idx * segAngle + 1.8
                  const end = (idx + 1) * segAngle - 1.8
                  const mid = (start + end) / 2
                  const labelPos = polarToCartesian(180, 180, 128, mid)
                  const isActive = comp.id === active.id
                  return (
                    <g
                      key={comp.id}
                      onClick={() => setSelectedId(comp.id)}
                      onMouseEnter={() => setSelectedId(comp.id)}
                      style={{ cursor: 'pointer' }}
                      role="button"
                      tabIndex={0}
                      aria-label={`${comp.number} ${comp.title}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setSelectedId(comp.id)
                        }
                      }}
                    >
                      <path
                        d={describeArcWedge(180, 180, 96, isActive ? 160 : 152, start, end)}
                        fill={isActive ? '#B8361A' : '#E8E9E5'}
                        stroke="#14120F"
                        strokeWidth={isActive ? 1.2 : 0.9}
                      />
                      <text
                        x={labelPos.x}
                        y={labelPos.y + 4}
                        textAnchor="middle"
                        fontFamily='"DM Mono", monospace'
                        fontSize="12"
                        fontWeight="500"
                        fill={isActive ? '#F4F5F2' : '#14120F'}
                      >
                        {comp.number}
                      </text>
                    </g>
                  )
                })}

                {/* Center core readout */}
                <circle cx="180" cy="180" r="82" fill="#14120F" />
                <text
                  x="180"
                  y="170"
                  textAnchor="middle"
                  fontFamily='"DM Mono", monospace'
                  fontSize="11"
                  fill="rgba(232,233,229,0.7)"
                >
                  ACTIVE · {active.number} / 07
                </text>
                <text
                  x="180"
                  y="194"
                  textAnchor="middle"
                  fontFamily='"Archivo", sans-serif'
                  fontSize="15"
                  fontWeight="500"
                  fill="#E8E9E5"
                >
                  CORE
                </text>
                <text
                  x="180"
                  y="212"
                  textAnchor="middle"
                  fontFamily='"Archivo", sans-serif'
                  fontSize="15"
                  fontWeight="500"
                  fill="#E8E9E5"
                >
                  COMPETENCIES
                </text>
              </svg>
            </div>

            {/* Active competency detail box */}
            <div className="mt-6 pt-5 border-t border-[var(--rule)]">
              <div className="flex items-start gap-3">
                <span className="w-10 h-10 bg-[var(--accent)] text-[var(--accent-ink)] flex items-center justify-center shrink-0">
                  <ActiveIcon size={18} />
                </span>
                <div>
                  <h3 className="font-display text-[19px] font-medium tracking-[-0.02em] leading-snug text-[var(--ink)] m-0">
                    {active.title}
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-[var(--ink-66)] mt-2 mb-0">
                    {active.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 cols: Interactive technical ledger rows */}
          <div className="lg:col-span-7 border-t border-[var(--rule-2)]">
            {CORE_COMPETENCIES.map((comp) => {
              const Icon = ICON_MAP[comp.iconName]
              const isActive = comp.id === active.id
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setSelectedId(comp.id)}
                  onMouseEnter={() => setSelectedId(comp.id)}
                  className={`w-full text-left border-b border-[var(--rule)] px-4 sm:px-6 py-5 sm:py-6 flex items-start gap-4 sm:gap-6 transition-all duration-300 cursor-pointer group ${
                    isActive
                      ? 'bg-[var(--sheet)] border-l-4 border-l-[var(--accent)]'
                      : 'bg-transparent hover:bg-[var(--sheet)]/70 border-l-4 border-l-transparent'
                  }`}
                >
                  <span
                    className={`font-mono-tech text-[13px] font-medium pt-0.5 shrink-0 ${
                      isActive ? 'text-[var(--accent)]' : 'text-[var(--ink-66)]'
                    }`}
                  >
                    {comp.number}
                  </span>

                  <span
                    className={`w-10 h-10 border flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[var(--ink)] border-[var(--ink)] text-[var(--ground)]'
                        : 'bg-[var(--sheet)] border-[var(--rule-2)] text-[var(--ink)] group-hover:border-[var(--ink)]'
                    }`}
                  >
                    <Icon size={17} />
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-[19px] sm:text-[21px] font-medium tracking-[-0.02em] leading-[1.2] text-[var(--ink)] m-0">
                        {comp.title}
                      </h3>
                      <span className="font-mono-tech text-[11px] text-[var(--ink-66)]">
                        {comp.tag}
                      </span>
                    </div>
                    <p className="text-[14.5px] leading-[1.55] text-[var(--ink-66)] mt-1.5 mb-0">
                      {comp.summary}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className={`shrink-0 mt-1 transition-all ${
                      isActive
                        ? 'text-[var(--accent)] translate-x-0.5 -translate-y-0.5'
                        : 'text-[var(--ink-40)] group-hover:text-[var(--ink)]'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* Highlighted Zero-Additional-Cost & 5 Key Value Propositions */}
        <div className="mt-20 lg:mt-24 pt-12 border-t border-[var(--rule-2)]">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <span className="eyebrow">Key Value Proposition</span>
              <h3 className="font-display text-[28px] sm:text-[38px] font-medium tracking-[-0.035em] leading-[1.05] mt-3 m-0">
                Built around a <span className="text-[var(--accent)]">zero-additional-cost</span> model.
              </h3>
            </div>
            <p className="font-mono-tech text-[12px] text-[var(--ink-66)] max-w-[24rem] m-0">
              Measurable outcomes designed to pay back from day-one operational efficiencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border-t border-l border-[var(--rule-2)]">
            {VALUE_PROPOSITIONS.map((val) => (
              <div
                key={val.number}
                className={`p-6 border-r border-b border-[var(--rule-2)] flex flex-col justify-between gap-6 transition-colors duration-300 ${
                  val.highlight
                    ? 'bg-[var(--ink)] text-[var(--ground)]'
                    : 'bg-[var(--sheet)] text-[var(--ink)] hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono-tech text-[12.5px] font-medium ${
                      val.highlight ? 'text-[var(--accent)]' : 'text-[var(--accent)]'
                    }`}
                  >
                    {val.number}
                  </span>
                  {val.highlight && (
                    <span className="font-mono-tech text-[10.5px] px-2 py-0.5 border border-[var(--on-ink-20)] text-[var(--on-ink-72)]">
                      Core Model
                    </span>
                  )}
                </div>

                <div>
                  <h4 className="font-display text-[17.5px] font-medium leading-[1.2] tracking-[-0.02em] m-0">
                    {val.title}
                  </h4>
                  <p
                    className={`text-[13.5px] leading-[1.5] mt-3 mb-0 ${
                      val.highlight ? 'text-[var(--on-ink-72)]' : 'text-[var(--ink-66)]'
                    }`}
                  >
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
