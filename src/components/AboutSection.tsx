import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { BRAND, DIVISIONS } from '../data/drsData'

interface AboutSectionProps {
  onNavigate: (href: string) => void
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  const [activeId, setActiveId] = useState(DIVISIONS[0].id)
  const active = DIVISIONS.find((d) => d.id === activeId) ?? DIVISIONS[0]

  return (
    <section
      id="about"
      className="sec-pad bg-[var(--ground)] border-t border-[var(--rule)]"
    >
      <div className="container-drs">
        {/* Asymmetric Drawbore section header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-16 lg:mb-20">
          <div className="lg:col-span-3">
            <span className="eyebrow">Section 02 · About DRS Group</span>
            <p className="font-mono-tech text-[12px] text-[var(--ink-66)] mt-3">
              Three unified divisions.<br />One governance standard.
            </p>
          </div>
          <div className="lg:col-span-9 reveal-up">
            <h2 className="h-section text-[var(--ink)] m-0">
              Building Better Businesses Through{' '}
              <span className="text-[var(--ink-40)]">Intelligent Solutions.</span>
            </h2>
          </div>
        </div>

        {/* Interconnected interactive 3-division architectural system */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-[var(--rule-2)] bg-[var(--sheet)]">
          {/* Left 7 cols: Interactive interconnected SVG blueprint */}
          <div className="lg:col-span-7 relative p-6 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-[var(--rule)] flex flex-col justify-between min-h-[420px] sm:min-h-[490px] bg-[var(--ground)]/50">
            <div className="flex items-center justify-between font-mono-tech text-[12px] text-[var(--ink-66)] mb-4">
              <span>Integrated Ecosystem Diagram</span>
              <span className="text-[var(--accent)]">Select node to inspect</span>
            </div>

            <div className="relative w-full flex-1 flex items-center justify-center">
              <svg
                viewBox="0 0 600 400"
                className="w-full h-auto max-h-[370px] overflow-visible"
                role="img"
                aria-label="Interconnected system diagram linking DRS Consultancy Services, DRS Smart Solutions, and DRS Foundation"
              >
                {/* Outer drafting rings */}
                <circle
                  cx="300"
                  cy="200"
                  r="158"
                  fill="none"
                  stroke="rgba(20,18,15,0.12)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="300"
                  cy="200"
                  r="102"
                  fill="none"
                  stroke="rgba(20,18,15,0.16)"
                  strokeWidth="1"
                />

                {/* Triangular interconnecting paths between the 3 divisions */}
                <path
                  d="M300 58 L468 292 L132 292 Z"
                  fill="none"
                  stroke="rgba(20,18,15,0.2)"
                  strokeWidth="1.2"
                />
                <path
                  d="M300 58 L468 292 L132 292 Z"
                  fill="none"
                  stroke="#B8361A"
                  strokeWidth="1.2"
                  strokeDasharray="6 8"
                  opacity="0.6"
                />

                {/* Radial spokes from central DRS core */}
                {[
                  { id: 'consultancy', x: 300, y: 58 },
                  { id: 'solutions', x: 468, y: 292 },
                  { id: 'foundation', x: 132, y: 292 },
                ].map((node) => {
                  const isActive = activeId === node.id
                  return (
                    <line
                      key={node.id}
                      x1="300"
                      y1="200"
                      x2={node.x}
                      y2={node.y}
                      stroke={isActive ? '#B8361A' : 'rgba(20,18,15,0.24)'}
                      strokeWidth={isActive ? 2 : 1}
                    />
                  )
                })}

                {/* Central DRS Group hub */}
                <g transform="translate(300,200)">
                  <circle
                    r="50"
                    fill="#14120F"
                    stroke="#14120F"
                    strokeWidth="1.5"
                  />
                  <image
                    href={BRAND.logoWhite}
                    x="-24"
                    y="-22"
                    width="48"
                    height="44"
                    preserveAspectRatio="xMidYMid meet"
                  />
                  <text
                    y="67"
                    textAnchor="middle"
                    fontFamily='"DM Mono", monospace'
                    fontSize="10.5"
                    fill="rgba(20,18,15,0.68)"
                  >
                    DRS GROUP CORE
                  </text>
                </g>

                {/* Interactive Division Nodes */}
                {[
                  {
                    id: 'consultancy',
                    x: 300,
                    y: 58,
                    num: '01',
                    line1: 'Consultancy',
                    line2: 'Services',
                    labelY: -46,
                  },
                  {
                    id: 'solutions',
                    x: 468,
                    y: 292,
                    num: '02',
                    line1: 'Smart',
                    line2: 'Solutions',
                    labelY: 50,
                  },
                  {
                    id: 'foundation',
                    x: 132,
                    y: 292,
                    num: '03',
                    line1: 'DRS',
                    line2: 'Foundation',
                    labelY: 50,
                  },
                ].map((node) => {
                  const isActive = activeId === node.id
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x},${node.y})`}
                      onClick={() => setActiveId(node.id)}
                      onMouseEnter={() => setActiveId(node.id)}
                      style={{ cursor: 'pointer' }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${node.line1} ${node.line2}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setActiveId(node.id)
                        }
                      }}
                    >
                      {isActive && (
                        <circle
                          r="40"
                          fill="rgba(184,54,26,0.09)"
                          stroke="#B8361A"
                          strokeWidth="1"
                          strokeDasharray="3 3"
                        />
                      )}
                      <circle
                        r="30"
                        fill={isActive ? '#B8361A' : '#F4F5F2'}
                        stroke={isActive ? '#B8361A' : '#14120F'}
                        strokeWidth="1.4"
                      />
                      <text
                        y="4"
                        textAnchor="middle"
                        fontFamily='"DM Mono", monospace'
                        fontSize="12.5"
                        fontWeight="500"
                        fill={isActive ? '#F4F5F2' : '#14120F'}
                      >
                        {node.num}
                      </text>
                      <text
                        y={node.labelY}
                        textAnchor="middle"
                        fontFamily='"Archivo", sans-serif'
                        fontSize="14.5"
                        fontWeight="500"
                        fill="#14120F"
                      >
                        {node.line1} {node.line2}
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-[var(--rule)] font-mono-tech text-[11.5px] text-[var(--ink-66)]">
              <span>Operational excellence · Innovation · Sustainable growth</span>
              <span>Active: Division {active.index}</span>
            </div>
          </div>

          {/* Right 5 cols: Active division detail panel + selector tabs */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            {/* Division switcher strip */}
            <div className="grid grid-cols-3 border-b border-[var(--rule)]">
              {DIVISIONS.map((div) => {
                const isSelected = div.id === active.id
                return (
                  <button
                    key={div.id}
                    type="button"
                    onClick={() => setActiveId(div.id)}
                    className={`px-3 py-4 text-left border-r last:border-r-0 border-[var(--rule)] transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--ink)] text-[var(--ground)]'
                        : 'bg-[var(--sheet)] text-[var(--ink-80)] hover:bg-[var(--shade)]'
                    }`}
                  >
                    <span
                      className={`font-mono-tech text-[11px] block ${
                        isSelected ? 'text-[var(--on-ink-72)]' : 'text-[var(--accent)]'
                      }`}
                    >
                      {div.index}
                    </span>
                    <span className="text-[12.5px] font-medium block mt-1 leading-tight">
                      {div.shortName}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Detail body */}
            <div className="p-7 sm:p-10 flex-1 flex flex-col justify-between gap-8">
              <div>
                <div className="font-mono-tech text-[12px] text-[var(--accent)] mb-3">
                  Division {active.index} · {active.metricLabel}
                </div>
                <h3 className="font-display text-[28px] sm:text-[34px] font-medium tracking-[-0.035em] leading-[1.06] text-[var(--ink)]">
                  {active.name}
                </h3>
                <p className="text-[15px] font-medium text-[var(--ink-80)] mt-2">
                  {active.tagline}
                </p>
                <p className="text-[15.5px] leading-[1.6] text-[var(--ink-66)] mt-5">
                  {active.description}
                </p>

                <ul className="mt-6 space-y-3 border-t border-[var(--rule)] pt-5 list-none p-0 m-0">
                  {active.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14.5px] text-[var(--ink)]"
                    >
                      <Check
                        size={16}
                        className="text-[var(--accent)] shrink-0 mt-1"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--rule)]">
                <a
                  href={active.targetId}
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate(active.targetId)
                  }}
                  className="btn-drs group"
                >
                  <span>Explore {active.shortName}</span>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <span className="font-mono-tech text-[12px] text-[var(--ink-66)]">
                  www.drsss.net
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Concise narrative footnote row */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-[var(--rule)]">
          <div>
            <div className="font-mono-tech text-[12px] text-[var(--accent)] mb-2">
              01 · Advisory Rigor
            </div>
            <p className="text-[15px] text-[var(--ink-80)] leading-[1.55] m-0">
              Deep cost mapping, process redesign, and ROI-driven governance that transform fragmented facility operations into accountable systems.
            </p>
          </div>
          <div>
            <div className="font-mono-tech text-[12px] text-[var(--accent)] mb-2">
              02 · Engineering Delivery
            </div>
            <p className="text-[15px] text-[var(--ink-80)] leading-[1.55] m-0">
              Trained field engineers delivering electrical, UPS, HVAC, data centre, security, and fire solutions with a Pan-India service network.
            </p>
          </div>
          <div>
            <div className="font-mono-tech text-[12px] text-[var(--accent)] mb-2">
              03 · Responsible Growth
            </div>
            <p className="text-[15px] text-[var(--ink-80)] leading-[1.55] m-0">
              Measuring progress not only through financial savings, but through lasting positive impact on communities via DRS Foundation.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
