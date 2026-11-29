import { useMemo, useRef, useState } from 'react'
import { ArrowUpRight, ExternalLink, Images } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import {
  projectsData,
  getProjectImages,
  normalizeExternalUrl,
} from '../data/projects'
import { SPRING } from '../lib/motion'
import Section from './Section'
import Reveal from './Reveal'
import ProjectModal from './ProjectModal'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'landing', label: 'Landing pages' },
  { id: 'system', label: 'Web systems' },
]

export default function Work({ data = projectsData, headingLevel = 'h1' }) {
  const source =
    (typeof window !== 'undefined' && window.__PORTFOLIO_TEST_OVERRIDES__?.projects) || data

  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProjectKey, setSelectedProjectKey] = useState(null)
  const triggerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  // Sort so landing pages always appear first in 'All'
  const orderedProjects = useMemo(() => {
    const valid = (Array.isArray(source) ? source : []).filter((p) => p && p.title)
    return [...valid].sort((a, b) => {
      const aRank = a.type === 'landing' ? 0 : 1
      const bRank = b.type === 'landing' ? 0 : 1
      return aRank - bRank
    })
  }, [source])

  const counts = useMemo(
    () => ({
      all: orderedProjects.length,
      landing: orderedProjects.filter((p) => p.type === 'landing').length,
      system: orderedProjects.filter((p) => p.type === 'system').length,
    }),
    [orderedProjects]
  )

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return orderedProjects
    return orderedProjects.filter((p) => p.type === activeFilter)
  }, [orderedProjects, activeFilter])

  const handleFilterKeyDown = (e) => {
    const idx = FILTERS.findIndex((f) => f.id === activeFilter)
    let nextIdx = -1
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % FILTERS.length
    if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + FILTERS.length) % FILTERS.length
    if (e.key === 'Home') nextIdx = 0
    if (e.key === 'End') nextIdx = FILTERS.length - 1
    if (nextIdx >= 0) {
      e.preventDefault()
      const next = FILTERS[nextIdx]
      setActiveFilter(next.id)
      document.getElementById(`work-filter-${next.id}`)?.focus()
    }
  }

  const selectedProject = useMemo(() => {
    if (!selectedProjectKey) return null
    return orderedProjects.find((p) => (p.id || p.title) === selectedProjectKey) || null
  }, [orderedProjects, selectedProjectKey])

  const handleOpenProject = (project, buttonEl) => {
    triggerRef.current = buttonEl
    setSelectedProjectKey(project.id || project.title)
  }

  return (
    <Section
      id="work"
      label="web development"
      heading="Websites & interfaces"
      headingAccent="built to perform."
      headingLevel={headingLevel}
      description="Responsive, user-friendly client websites and functional web systems—converting designs into clean, accessible interfaces across desktop, tablet, and mobile. Click any card to view all screenshots."
    >
      {/* Text Filter Tabs with Sliding Monochrome Indicator */}
      <div
        role="tablist"
        aria-label="Filter projects by type"
        onKeyDown={handleFilterKeyDown}
        className="flex items-center gap-6 overflow-x-auto border-b border-line mb-8 pb-px"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id
          return (
            <button
              key={filter.id}
              id={`work-filter-${filter.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="work-project-list"
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveFilter(filter.id)}
              className={`relative pb-3 text-sm whitespace-nowrap transition-colors duration-150 ${
                isActive ? 'text-ink font-medium' : 'text-muted hover:text-ink'
              }`}
            >
              <span>{filter.label}</span>
              <span className="ml-1.5 font-mono text-[11px] text-subtle tabular-nums">
                {counts[filter.id]}
              </span>
              {isActive && (
                <motion.span
                  layoutId="work-filter-indicator"
                  transition={SPRING}
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-ink"
                />
              )}
            </button>
          )
        })}
      </div>

      {/* Half-Image / Half-Description Split Cards */}
      <div
        id="work-project-list"
        role="tabpanel"
        aria-labelledby={`work-filter-${activeFilter}`}
        className="space-y-6"
      >
        {filteredProjects.length === 0 ? (
          <p className="py-12 font-mono text-xs text-muted border-y border-line">
            // no projects in this category yet
          </p>
        ) : (
          filteredProjects.map((project, idx) => {
            const typeLabel = project.type === 'system' ? 'Web system' : 'Landing page'
            const stackList = Array.isArray(project.stack) ? project.stack.filter(Boolean) : []
            const visibleStack = stackList.slice(0, 5)
            const extraStackCount = Math.max(0, stackList.length - visibleStack.length)
            const slides = getProjectImages(project)
            const coverImage = slides[0]?.src || ''
            const liveUrl = normalizeExternalUrl(project.live)

            return (
              <Reveal key={project.id || project.title} delay={Math.min(idx * 0.04, 0.16)}>
                <article
                  data-testid="work-card"
                  data-project-type={project.type}
                  className="group relative grid grid-cols-1 md:grid-cols-12 border border-line bg-canvas hover:border-line-strong transition-colors duration-200 overflow-hidden"
                >
                  {/* Left Half: Project Preview Image (auto-hidden when blank) */}
                  {coverImage && (
                    <div className="relative md:col-span-6 aspect-[16/10] md:aspect-auto md:min-h-[268px] lg:min-h-[292px] bg-surface overflow-hidden border-b md:border-b-0 md:border-r border-line">
                      <img
                        src={coverImage}
                        alt={`${project.title} preview`}
                        width={960}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className={`block w-full h-full object-cover object-top ${
                          shouldReduceMotion
                            ? ''
                            : 'transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                        }`}
                      />

                      {/* Screen Count Indicator */}
                      {slides.length > 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 border border-line-strong bg-canvas px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink tabular-nums"
                        >
                          <Images className="w-3 h-3" aria-hidden="true" />
                          <span>{slides.length} screens</span>
                        </span>
                      )}
                    </div>
                  )}

                  {/* Right Half: Structured Editorial Description & Actions */}
                  <div
                    className={`${
                      coverImage ? 'md:col-span-6' : 'md:col-span-12'
                    } p-5 sm:p-6 lg:p-7 flex flex-col justify-between gap-5 min-w-0`}
                  >
                    <div className="min-w-0">
                      {/* Index · Category · Year · Role */}
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-subtle mb-3">
                        <span className="inline-flex items-center gap-2 tabular-nums">
                          <span className="text-ink">{String(idx + 1).padStart(2, '0')}</span>
                          <span aria-hidden="true">·</span>
                          <span>{typeLabel}</span>
                          {project.year && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{project.year}</span>
                            </>
                          )}
                        </span>

                        {project.role && (
                          <span className="border border-line bg-surface px-2 py-0.5 text-[10px] text-muted">
                            {project.role}
                          </span>
                        )}
                      </div>

                      {/* Accessible Stretched Trigger Button on Heading */}
                      <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink leading-snug">
                        <button
                          type="button"
                          data-testid="work-row"
                          data-project-type={project.type}
                          onClick={(e) => handleOpenProject(project, e.currentTarget)}
                          className="text-left w-full break-words [overflow-wrap:anywhere] after:content-[''] after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4"
                        >
                          {project.title}
                        </button>
                      </h3>

                      {/* Concise Description */}
                      {project.description && (
                        <p className="mt-3 text-sm text-muted leading-relaxed line-clamp-3 break-words [overflow-wrap:anywhere]">
                          {project.description}
                        </p>
                      )}

                      {/* Tech Stack Pills */}
                      {visibleStack.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
                          {visibleStack.map((tech) => (
                            <li
                              key={tech}
                              className="border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-ink"
                            >
                              {tech}
                            </li>
                          ))}
                          {extraStackCount > 0 && (
                            <li className="border border-line px-2 py-0.5 font-mono text-[11px] text-subtle">
                              +{extraStackCount}
                            </li>
                          )}
                        </ul>
                      )}
                    </div>

                    {/* Footer Action Strip */}
                    <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-muted group-hover:text-ink transition-colors duration-150"
                      >
                        <span>{slides.length > 1 ? 'Open slideshow & details' : 'View project details'}</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150"
                          aria-hidden="true"
                        />
                      </span>

                      {liveUrl && (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid="work-card-live"
                          aria-label={`Visit ${project.title} live website`}
                          className="relative z-10 inline-flex items-center gap-1.5 min-h-[34px] px-3.5 py-1 bg-invert-bg text-invert-fg font-mono text-[11px] uppercase tracking-wider hover:opacity-85 transition-opacity duration-150"
                        >
                          <span>Live</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })
        )}
      </div>

      {/* Project Detail Slideshow Modal */}
      <ProjectModal
        project={selectedProject}
        triggerRef={triggerRef}
        onClose={() => setSelectedProjectKey(null)}
      />
    </Section>
  )
}
