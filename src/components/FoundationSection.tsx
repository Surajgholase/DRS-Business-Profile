import { useState, useEffect } from 'react'
import { X, Expand } from 'lucide-react'
import { FOUNDATION_PHOTOS, type FoundationPhoto } from '../data/drsData'

type FilterKey = 'all' | 'walkathon' | 'books'

export function FoundationSection() {
  const [filter, setFilter] = useState<FilterKey>('all')
  const [lightbox, setLightbox] = useState<FoundationPhoto | null>(null)

  const filtered =
    filter === 'all'
      ? FOUNDATION_PHOTOS
      : FOUNDATION_PHOTOS.filter((p) => p.category === filter)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    if (lightbox) {
      window.addEventListener('keydown', onKey)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox])

  return (
    <section
      id="foundation"
      className="sec-pad bg-[var(--sheet)] border-t border-[var(--rule)]"
    >
      <div className="container-drs">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-3">
            <span className="eyebrow">Section 11 · DRS Foundation</span>
            <p className="font-mono-tech text-[12px] text-[var(--ink-66)] mt-3">
              Social Responsibility<br />Authentic Field Photography
            </p>
          </div>
          <div className="lg:col-span-9 reveal-up">
            <h2 className="h-section text-[var(--ink)] m-0">
              Creating Positive Impact{' '}
              <span className="text-[var(--accent)]">Beyond Business.</span>
            </h2>
          </div>
        </div>

        {/* Supporting quote block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-10 border-y border-[var(--rule-2)] mb-12 items-center">
          <div className="lg:col-span-8">
            <blockquote className="m-0 font-display text-[24px] sm:text-[32px] lg:text-[36px] font-normal leading-[1.18] tracking-[-0.03em] text-[var(--ink)]">
              &ldquo;True success is measured not only by profit, but by the positive impact we create for people and the planet.&rdquo;
            </blockquote>
          </div>
          <div className="lg:col-span-4 lg:text-right space-y-2">
            <div className="font-mono-tech text-[12px] text-[var(--accent)] font-medium">
              DRS Foundation Initiatives
            </div>
            <p className="text-[14.5px] text-[var(--ink-66)] m-0 leading-[1.55]">
              Community wellness Walkathon events and school Bags &amp; Books Distribution drives captured across our activities.
            </p>
          </div>
        </div>

        {/* Interactive filter pill track (Drawbore style) */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div
            role="tablist"
            aria-label="Filter foundation activities"
            className="inline-flex p-1 rounded-[2px] bg-[var(--shade)] border border-[var(--rule)]"
          >
            {[
              { key: 'all' as FilterKey, label: 'All Activities (10)' },
              { key: 'walkathon' as FilterKey, label: 'Walkathon (05)' },
              { key: 'books' as FilterKey, label: 'Bags & Books (05)' },
            ].map((tab) => {
              const active = filter === tab.key
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.key)}
                  className={`px-4 sm:px-5 py-2 rounded-[2px] text-[13.5px] font-medium transition-colors duration-200 cursor-pointer border-0 ${
                    active
                      ? 'bg-[var(--ink)] text-[var(--ground)]'
                      : 'bg-transparent text-[var(--ink-80)] hover:text-[var(--ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
          <span className="font-mono-tech text-[11.5px] text-[var(--ink-66)]">
            Click any photograph to view full size
          </span>
        </div>

        {/* Editorial photo gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {filtered.map((photo, idx) => {
            const isHeroTile = filter === 'all' && (idx === 0 || idx === 5)
            return (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightbox(photo)}
                className={`group relative overflow-hidden border border-[var(--rule-2)] bg-[var(--ground)] text-left p-0 cursor-pointer flex flex-col ${
                  isHeroTile ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : ''
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    isHeroTile ? 'aspect-[4/3] lg:h-full' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--night)]/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-[var(--ground)]/90 font-mono-tech text-[10.5px] text-[var(--ink)]">
                    {photo.category === 'walkathon' ? 'Walkathon' : 'Bags & Books'}
                  </span>
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-[2px] bg-[var(--night)]/75 text-[var(--night-ink)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand size={14} />
                  </span>
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-[12.5px] leading-[1.35] text-[var(--night-ink)] m-0 font-medium">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Lightbox modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-[var(--backdrop)] backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.caption}
        >
          <div
            className="modal-animate relative max-w-[920px] w-full bg-[var(--sheet)] border border-[var(--rule-2)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--rule)]">
              <span className="font-mono-tech text-[12px] text-[var(--ink-66)]">
                DRS Foundation · {lightbox.category === 'walkathon' ? 'Walkathon' : 'Bags & Books Distribution'}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photograph preview"
                className="w-9 h-9 rounded-[2px] border border-[var(--rule-2)] flex items-center justify-center hover:border-[var(--ink)] bg-transparent cursor-pointer text-[var(--ink)]"
              >
                <X size={16} />
              </button>
            </div>
            <div className="bg-[var(--night)] flex items-center justify-center max-h-[72vh] overflow-hidden">
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="px-5 py-4 border-t border-[var(--rule)]">
              <p className="text-[14.5px] text-[var(--ink)] m-0">{lightbox.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
