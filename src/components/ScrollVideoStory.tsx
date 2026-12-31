import { useEffect, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'

interface StoryChapter {
  index: string
  range: [number, number]
  kicker: string
  title: string
  accentTitle: string
  copy: string
  metrics: { label: string; value: string }[]
  specPhase: string
  specComponent: string
  specAction: string
  callout?: { x: string; y: string; label: string; sub: string }
}

const TOTAL_FRAMES = 120

const frameUrl = (idx: number) =>
  `/assets/frames/frame_${String(idx + 1).padStart(3, '0')}.webp`

const CHAPTERS: StoryChapter[] = [
  {
    index: '01',
    range: [0, 0.19],
    kicker: 'Baseline Asset · Sealed Assembly',
    title: 'Every system starts',
    accentTitle: 'from the outside.',
    copy: 'Before optimizing cost or uptime across a corporate portfolio, DRS evaluates the complete installed asset, from exterior condition and load demand to real operating baselines.',
    metrics: [
      { label: 'Audit Scope', value: 'End-to-End' },
      { label: 'Disruption', value: 'Minimal' },
      { label: 'Mode', value: 'Baseline' },
    ],
    specPhase: '01 · External Assessment',
    specComponent: 'Sealed HVAC Enclosure',
    specAction: 'Scroll to open assembly',
  },
  {
    index: '02',
    range: [0.19, 0.37],
    kicker: 'Stage 02 · Filtration & Airflow',
    title: 'Opening intake paths',
    accentTitle: 'to expose efficiency.',
    copy: 'Front louvers articulate and filter meshes lift clear. Disciplined preventive maintenance on intake geometry keeps airflow unobstructed and prevents unnecessary compressor draw.',
    metrics: [
      { label: 'Focus', value: 'Airflow QA' },
      { label: 'Standard', value: 'Pan-India' },
      { label: 'Uptime', value: 'Continuous' },
    ],
    specPhase: '02 · Intake Separation',
    specComponent: 'Louver & Mesh Filter',
    specAction: 'Inspecting static resistance',
    callout: {
      x: '56%',
      y: '34%',
      label: 'Filter Mesh Layer',
      sub: 'Preventive airflow hygiene',
    },
  },
  {
    index: '03',
    range: [0.37, 0.56],
    kicker: 'Stage 03 · Thermal Core & Controls',
    title: 'Copper coils meet',
    accentTitle: 'intelligent controls.',
    copy: 'Inside the fascia, aluminum fins and copper heat-exchanger coils work alongside the primary control PCB. DRS benchmarks thermal efficiency and electronics health across every unit.',
    metrics: [
      { label: 'Core', value: 'Evaporator' },
      { label: 'Controls', value: 'PCB Board' },
      { label: 'Approach', value: 'Data-Led' },
    ],
    specPhase: '03 · Core Reveal',
    specComponent: 'Heat Exchanger + PCB',
    specAction: 'Thermal & control audit',
    callout: {
      x: '68%',
      y: '46%',
      label: 'Control PCB Module',
      sub: 'Smart monitoring & relays',
    },
  },
  {
    index: '04',
    range: [0.56, 0.78],
    kicker: 'Stage 04 · Mechanical Disassembly',
    title: 'Precision engineering',
    accentTitle: 'at component level.',
    copy: 'The cross-flow blower wheel, electric drive motor, and structural mounting chassis separate cleanly, mirroring how DRS audits AMCs, vendor pricing, and equipment lifecycles line by line.',
    metrics: [
      { label: 'Drive', value: 'Blower + Motor' },
      { label: 'Mount', value: 'Rear Chassis' },
      { label: 'Governance', value: 'AMC Audit' },
    ],
    specPhase: '04 · Exploded Anatomy',
    specComponent: 'Blower · Motor · Chassis',
    specAction: 'Component lifecycle review',
    callout: {
      x: '46%',
      y: '61%',
      label: 'Cross-Flow Blower',
      sub: 'Balanced acoustic output',
    },
  },
  {
    index: '05',
    range: [0.78, 1.01],
    kicker: 'Verified Case Study · 18,000 TR',
    title: 'Full transparency',
    accentTitle: 'drives real savings.',
    copy: 'When every component, contract, and vendor benchmark is visible, waste disappears. In our reported 18,000 TR corporate HVAC engagement, DRS delivered 20-25% cost reduction (₹2.5 Crore yearly savings).',
    metrics: [
      { label: 'System Size', value: '18,000 TR' },
      { label: 'Cost Cut', value: '20-25%' },
      { label: 'Annual Saved', value: '₹2.5 Cr*' },
    ],
    specPhase: '05 · Complete Blueprint',
    specComponent: 'Full HVAC Sub-Assembly',
    specAction: 'Optimized · Zero downtime',
    callout: {
      x: '58%',
      y: '54%',
      label: '18,000 TR Benchmark',
      sub: '₹2.5 Cr/yr reported savings*',
    },
  },
]

export function ScrollVideoStory() {
  const wrapperRef = useRef<HTMLElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const framesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null))
  const currentFrameRef = useRef<number>(0)
  const targetFrameRef = useRef<number>(0)
  const rafRef = useRef<number>(0)

  const [progress, setProgress] = useState(0)
  const [loadedCount, setLoadedCount] = useState(0)
  const [activeChapterIdx, setActiveChapterIdx] = useState(0)
  const [displayFrame, setDisplayFrame] = useState(1)
  const [reducedMotion, setReducedMotion] = useState(false)

  // Draw a frame cleanly onto canvas with subtle overscan + seamless warm-stone edge blending
  const drawFrame = (frameIdx: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Find exact frame or closest loaded fallback
    let img = framesRef.current[frameIdx]
    if (!img) {
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (frameIdx - d >= 0 && framesRef.current[frameIdx - d]) {
          img = framesRef.current[frameIdx - d]
          break
        }
        if (frameIdx + d < TOTAL_FRAMES && framesRef.current[frameIdx + d]) {
          img = framesRef.current[frameIdx + d]
          break
        }
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const cw = canvas.clientWidth
    const ch = canvas.clientHeight
    if (cw === 0 || ch === 0) return

    if (canvas.width !== Math.floor(cw * dpr) || canvas.height !== Math.floor(ch * dpr)) {
      canvas.width = Math.floor(cw * dpr)
      canvas.height = Math.floor(ch * dpr)
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.fillStyle = '#E8E9E5'
    ctx.fillRect(0, 0, cw, ch)

    // Cover-fit with gentle 1.07 overscan so any outer edge vignette/corner mark stays cleanly cropped
    const imgRatio = img.naturalWidth / img.naturalHeight
    const boxRatio = cw / ch
    let drawW = cw
    let drawH = ch
    let offsetX = 0
    let offsetY = 0
    const zoom = cw >= 1024 ? 1.08 : 1.05

    if (boxRatio > imgRatio) {
      drawW = cw * zoom
      drawH = (cw / imgRatio) * zoom
      offsetX = (cw - drawW) * 0.5
      // Shift subtly right on desktop so the left Drawbore editorial column has serene breathing room
      offsetY = (ch - drawH) * 0.5
    } else {
      drawH = ch * zoom
      drawW = ch * imgRatio * zoom
      offsetX = (cw - drawW) * 0.5
      offsetY = (ch - drawH) * 0.5
    }

    // Slight horizontal focal offset on desktop to frame the exploded unit in right-center
    if (cw >= 1024) {
      offsetX += cw * 0.08
    }

    ctx.drawImage(img, offsetX, offsetY, drawW, drawH)

    // Subtle warm-stone tint glaze so the studio backdrop locks seamlessly to #E8E9E5
    ctx.fillStyle = 'rgba(232, 233, 229, 0.08)'
    ctx.fillRect(0, 0, cw, ch)
  }

  // Preload all 120 WebP frames progressively (key frames first, then full sequence)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setReducedMotion(prefersReduced)

    let cancelled = false
    let loaded = 0

    const loadIndex = (i: number) =>
      new Promise<void>((resolve) => {
        if (framesRef.current[i] || cancelled) {
          resolve()
          return
        }
        const img = new Image()
        img.decoding = 'async'
        img.src = frameUrl(i)
        img.onload = () => {
          if (cancelled) return
          framesRef.current[i] = img
          loaded++
          setLoadedCount(loaded)
          if (i === 0 && !prefersReduced) {
            drawFrame(0)
          }
          if (prefersReduced && i === 107) {
            drawFrame(107)
          }
          resolve()
        }
        img.onerror = () => resolve()
      })

    const preload = async () => {
      if (prefersReduced) {
        await loadIndex(107)
        await loadIndex(0)
        return
      }
      // Step 1: Load frame 0 + coarse keyframes immediately for instant scrubbing
      const coarse: number[] = []
      for (let i = 0; i < TOTAL_FRAMES; i += 10) coarse.push(i)
      await Promise.all(coarse.map(loadIndex))

      // Step 2: Load remaining frames in small parallel batches
      const remaining: number[] = []
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        if (!framesRef.current[i]) remaining.push(i)
      }
      const batchSize = 8
      for (let s = 0; s < remaining.length; s += batchSize) {
        if (cancelled) break
        await Promise.all(remaining.slice(s, s + batchSize).map(loadIndex))
      }
    }

    preload()

    const onResize = () => drawFrame(Math.round(currentFrameRef.current))
    window.addEventListener('resize', onResize)

    return () => {
      cancelled = true
      window.removeEventListener('resize', onResize)
    }
  }, [])

  // Smooth scroll-linked frame scrubbing loop (lerped for cinematic weight!)
  useEffect(() => {
    if (reducedMotion) return

    const onScroll = () => {
      const el = wrapperRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight)
      const raw = -rect.top / maxScroll
      const clamped = Math.min(1, Math.max(0, raw))
      targetFrameRef.current = clamped * (TOTAL_FRAMES - 1)
      setProgress(clamped)

      const chIdx = CHAPTERS.findIndex(
        (c) => clamped >= c.range[0] && clamped < c.range[1]
      )
      setActiveChapterIdx(chIdx === -1 ? CHAPTERS.length - 1 : chIdx)
    }

    const loop = () => {
      const diff = targetFrameRef.current - currentFrameRef.current
      if (Math.abs(diff) > 0.04) {
        currentFrameRef.current += diff * 0.28
        const idx = Math.min(
          TOTAL_FRAMES - 1,
          Math.max(0, Math.round(currentFrameRef.current))
        )
        drawFrame(idx)
        setDisplayFrame(idx + 1)
      }
      rafRef.current = window.requestAnimationFrame(loop)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    rafRef.current = window.requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.cancelAnimationFrame(rafRef.current)
    }
  }, [reducedMotion])

  const jumpToChapter = (idx: number) => {
    const ch = CHAPTERS[idx]
    if (!ch) return
    if (reducedMotion) {
      setActiveChapterIdx(idx)
      const f = Math.round(((ch.range[0] + ch.range[1]) * 0.5) * (TOTAL_FRAMES - 1))
      drawFrame(f)
      setDisplayFrame(f + 1)
      return
    }
    const el = wrapperRef.current
    if (!el) return
    const targetProgress = ch.range[0] + 0.03
    const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight)
    const y = el.offsetTop + targetProgress * maxScroll
    // Sync cleanly with Lenis if present, otherwise native smooth scroll
    const win = window as unknown as { __drsLenis?: { scrollTo: (t: number, opts?: { duration?: number }) => void } }
    if (win.__drsLenis) {
      win.__drsLenis.scrollTo(y, { duration: 1.05 })
    } else {
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  const chapter = CHAPTERS[activeChapterIdx]
  const loadPct = Math.round((loadedCount / TOTAL_FRAMES) * 100)

  return (
    <section
      ref={wrapperRef}
      id="story"
      aria-label="Scroll-driven exploded HVAC engineering story"
      className={`relative w-full bg-[var(--ground)] border-t border-[var(--rule)] ${
        reducedMotion ? 'py-20' : 'h-[320vh]'
      }`}
    >
      {/* Sticky full-viewport Drawbore #story stage */}
      <div
        className={`${
          reducedMotion
            ? 'relative min-h-[78vh] container-drs'
            : 'sticky top-0 h-screen h-[100svh] w-full overflow-hidden'
        } flex flex-col justify-between bg-[var(--ground)]`}
      >
        {/* Full-bleed scrubbed 120-frame canvas */}
        <div
          className={`${
            reducedMotion
              ? 'relative h-[420px] border border-[var(--rule-2)] mb-8'
              : 'absolute inset-0'
          } bg-[var(--ground)]`}
        >
          <canvas
            ref={canvasRef}
            aria-label="Scroll-controlled 3D exploded view of an air conditioning HVAC unit"
            className="w-full h-full block"
          />

          {/* Seamless warm putty studio feather masks */}
          {!reducedMotion && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[54%]"
                style={{
                  background:
                    'linear-gradient(90deg, #E8E9E5 0%, rgba(232,233,229,0.92) 48%, rgba(232,233,229,0.45) 78%, rgba(232,233,229,0) 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-28"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(232,233,229,0.92) 0%, rgba(232,233,229,0) 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
                style={{
                  background:
                    'linear-gradient(0deg, #E8E9E5 0%, rgba(232,233,229,0.88) 40%, rgba(232,233,229,0) 100%)',
                }}
              />
              {/* Subtle bottom-right studio veil to fully conceal corner mark cleanly */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 w-56 h-36"
                style={{
                  background:
                    'radial-gradient(ellipse at 100% 100%, #E8E9E5 35%, rgba(232,233,229,0) 80%)',
                }}
              />
            </>
          )}

          {/* Animated terracotta engineering callout dot synced to current exploded chapter */}
          {!reducedMotion && chapter.callout && (
            <div
              key={chapter.index}
              className="hidden lg:flex items-center gap-2.5 absolute pointer-events-none transition-all duration-500"
              style={{
                left: chapter.callout.x,
                top: chapter.callout.y,
                animation: 'modalIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both',
              }}
            >
              <span className="inline-flex h-2.5 w-2.5 bg-[var(--accent)] border border-[var(--sheet)] shrink-0" />
              <span className="px-3 py-1.5 bg-[var(--glass)] backdrop-blur-md border border-[var(--rule-2)] shadow-sm">
                <span className="block font-mono-tech text-[11px] font-medium text-[var(--accent)] leading-tight">
                  {chapter.callout.label}
                </span>
                <span className="block font-mono-tech text-[10px] text-[var(--ink-66)] leading-tight mt-0.5">
                  {chapter.callout.sub}
                </span>
              </span>
            </div>
          )}
        </div>

        {/* Top padding clearing fixed navbar */}
        <div className="relative z-10 container-drs pt-20 lg:pt-24 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="eyebrow">Engineering Breakdown · Scroll Story</span>
            {loadPct < 100 && !reducedMotion && (
              <span className="font-mono-tech text-[11px] text-[var(--ink-66)]">
                Buffering {loadPct}%
              </span>
            )}
          </div>
          <span className="hidden sm:inline font-mono-tech text-[11.5px] text-[var(--ink-66)]">
            {reducedMotion ? 'Interactive preview' : 'Scroll to disassemble & inspect'}
          </span>
        </div>

        {/* Center editorial story column and right 5-tick rail */}
        <div className="relative z-10 container-drs flex-1 flex items-center py-6">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 xl:col-span-4">
              {/* Drawbore giant chapter counter */}
              <div className="flex items-baseline gap-2.5 mb-4">
                <span
                  className="font-display font-medium text-[var(--ink)] tabular-nums leading-[0.88] tracking-[-0.05em]"
                  style={{ fontSize: 'clamp(44px, 4.8vw, 68px)', fontStretch: '112%' }}
                >
                  {chapter.index}
                </span>
                <span className="font-mono-tech text-[14px] text-[var(--ink-66)]">
                  / 0{CHAPTERS.length}
                </span>
              </div>

              <div className="font-mono-tech text-[12px] text-[var(--accent)] font-medium mb-3">
                {chapter.kicker}
              </div>

              <h2
                key={chapter.index}
                className="font-display font-medium text-[var(--ink)] m-0 leading-[1.02] tracking-[-0.035em]"
                style={{
                  fontSize: 'clamp(28px, 3vw, 44px)',
                  fontStretch: '108%',
                  animation: 'modalIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) both',
                }}
              >
                {chapter.title}{' '}
                <span className="text-[var(--ink-40)] block">
                  {chapter.accentTitle}
                </span>
              </h2>

              <p className="mt-4 text-[15px] sm:text-[15.5px] leading-[1.58] text-[var(--ink-80)] max-w-[29rem] m-0">
                {chapter.copy}
              </p>

              {/* 3-column Drawbore technical metrics ledger */}
              <dl className="mt-6 pt-5 border-t border-[var(--rule-2)] grid grid-cols-3 gap-4 m-0">
                {chapter.metrics.map((m) => (
                  <div key={m.label}>
                    <dt className="font-mono-tech text-[10.5px] text-[var(--ink-66)] m-0">
                      {m.label}
                    </dt>
                    <dd className="font-display text-[16px] sm:text-[18px] font-medium tracking-[-0.02em] text-[var(--ink)] mt-1 m-0">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {chapter.index === '05' && (
                <p className="mt-3 font-mono-tech text-[10.5px] text-[var(--ink-66)] m-0">
                  *Historical anonymized client result from DRS profile; not guaranteed for every organization.
                </p>
              )}

              {/* Quick chapter selector pills on mobile/reduced motion */}
              <div className="mt-5 flex flex-wrap gap-2 lg:hidden">
                {CHAPTERS.map((c, idx) => (
                  <button
                    key={c.index}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    className={`px-3 py-1.5 rounded-[2px] font-mono-tech text-[11px] border cursor-pointer transition-colors ${
                      idx === activeChapterIdx
                        ? 'bg-[var(--ink)] text-[var(--ground)] border-[var(--ink)]'
                        : 'bg-[var(--glass)] text-[var(--ink-80)] border-[var(--rule-2)]'
                    }`}
                  >
                    {c.index}
                  </button>
                ))}
              </div>
            </div>

            {/* Right-edge Drawbore 5-chapter vertical progress rail */}
            <div className="hidden lg:flex lg:col-start-12 justify-end">
              <div className="flex flex-col gap-3 items-end" role="tablist" aria-label="Story chapters">
                {CHAPTERS.map((c, idx) => {
                  const isActive = idx === activeChapterIdx
                  const segFill = reducedMotion
                    ? isActive
                      ? 1
                      : 0
                    : Math.min(
                        1,
                        Math.max(0, (progress - c.range[0]) / (c.range[1] - c.range[0]))
                      )
                  return (
                    <button
                      key={c.index}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => jumpToChapter(idx)}
                      className={`group flex items-center gap-2.5 bg-transparent border-0 p-1 cursor-pointer ${
                        isActive ? 'text-[var(--ink)]' : 'text-[var(--ink-40)] hover:text-[var(--ink-80)]'
                      }`}
                    >
                      <span
                        className={`font-mono-tech text-[11px] transition-opacity ${
                          isActive ? 'opacity-100 text-[var(--accent)] font-medium' : 'opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        {c.index}
                      </span>
                      <span className="w-10 h-[3px] bg-[var(--rule-2)] overflow-hidden block">
                        <span
                          className="block h-full bg-[var(--accent)] origin-left"
                          style={{ transform: `scaleX(${segFill})` }}
                        />
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar: scroll cue + Drawbore .block frosted spec readout */}
        <div className="relative z-10 container-drs pb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-center gap-2.5 font-mono-tech text-[11.5px] text-[var(--ink-66)]">
            <ArrowDown size={14} className="text-[var(--accent)]" />
            <span>
              {activeChapterIdx < 4
                ? 'Scroll to continue breakdown'
                : 'Breakdown complete. Continue to About DRS.'}
            </span>
          </div>

          {/* Exact Drawbore .glass-2 frosted technical spec block */}
          <div className="border border-[var(--rule-2)] bg-[var(--glass-2)] backdrop-blur-md px-4 py-3 sm:px-5 sm:py-3.5 min-w-[235px]">
            <div className="flex items-center justify-between gap-4 font-mono-tech text-[11px] text-[var(--ink-66)] border-b border-[var(--rule)] pb-1.5 mb-1.5">
              <span>{chapter.specPhase}</span>
              <span className="text-[var(--accent)] font-medium tabular-nums">
                {String(displayFrame).padStart(3, '0')} / {TOTAL_FRAMES}
              </span>
            </div>
            <div className="font-mono-tech text-[11.5px] text-[var(--ink)]">
              {chapter.specComponent}
            </div>
            <div className="font-mono-tech text-[10.5px] text-[var(--ink-66)] mt-0.5">
              {chapter.specAction} · {Math.round(progress * 100)}%
            </div>
          </div>
        </div>

        {/* Signature Drawbore 2px terracotta progress bar at bottom edge of sticky stage */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-[3px] bg-[var(--rule)] z-20"
          >
            <div
              className="h-full w-full bg-[var(--accent)] origin-left"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        )}
      </div>
    </section>
  )
}
