import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { videoEditingData } from '../data/videoEditing'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import VideoPlayer from '../components/VideoPlayer'

export default function VideoEditingPage({ data = videoEditingData }) {
  const source =
    (typeof window !== 'undefined' && window.__PORTFOLIO_TEST_OVERRIDES__?.videoEditing) || data

  const samples = Array.isArray(source?.samples)
    ? source.samples.filter((s) => s && s.title)
    : []
  const capabilities = Array.isArray(source?.capabilities)
    ? source.capabilities.filter(Boolean)
    : []

  return (
    <Section
      id="video-editing"
      label="video editing"
      heading="Visual storytelling,"
      headingAccent="frame by frame."
      headingLevel="h1"
      description={source?.intro}
      className="border-b-0"
    >
      {/* Capabilities Summary Bar */}
      {capabilities.length > 0 && (
        <ul
          aria-label="Video editing capabilities"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10"
        >
          {capabilities.map((cap, idx) => (
            <li
              key={idx}
              className="border border-line bg-surface/50 px-4 py-3 text-xs sm:text-sm text-ink flex items-start gap-2.5"
            >
              <span className="font-mono text-[11px] text-subtle tabular-nums shrink-0 mt-0.5">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="leading-snug">{cap}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Playable Video Showcase List */}
      {samples.length === 0 ? (
        <p className="py-12 font-mono text-xs text-muted border-y border-line">
          // no video editing samples added yet
        </p>
      ) : (
        <div className="space-y-8" data-testid="video-samples-list">
          {samples.map((sample, idx) => {
            const techniques = Array.isArray(sample.techniques)
              ? sample.techniques.filter(Boolean)
              : []

            return (
              <Reveal key={sample.id || sample.title} delay={Math.min(idx * 0.04, 0.16)}>
                <article
                  data-testid="video-sample-card"
                  className="grid grid-cols-1 lg:grid-cols-12 border border-line bg-canvas overflow-hidden"
                >
                  {/* Video Player Stage */}
                  <div className="lg:col-span-7 p-4 sm:p-5 bg-surface/40 border-b lg:border-b-0 lg:border-r border-line flex items-center justify-center">
                    <VideoPlayer sample={sample} />
                  </div>

                  {/* Video Project Details */}
                  <div className="lg:col-span-5 p-5 sm:p-6 lg:p-7 flex flex-col justify-between gap-6 min-w-0">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-subtle">
                        <span className="tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                          {sample.category ? ` · ${sample.category}` : ''}
                          {sample.year ? ` · ${sample.year}` : ''}
                        </span>
                        {sample.isPlaceholder && (
                          <span className="border border-line-strong bg-surface px-2 py-0.5 text-[10px] text-ink">
                            Ready for upload
                          </span>
                        )}
                      </div>

                      <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink leading-snug break-words [overflow-wrap:anywhere]">
                        {sample.title}
                      </h2>

                      {sample.description && (
                        <p className="text-sm text-muted leading-relaxed break-words [overflow-wrap:anywhere]">
                          {sample.description}
                        </p>
                      )}

                      <dl className="border-t border-line divide-y divide-line text-sm">
                        {sample.role && (
                          <div className="py-2.5 flex items-baseline justify-between gap-3">
                            <dt className="font-mono text-[11px] uppercase tracking-wider text-subtle shrink-0">
                              Role
                            </dt>
                            <dd className="text-ink text-right break-words [overflow-wrap:anywhere]">
                              {sample.role}
                            </dd>
                          </div>
                        )}
                        {sample.editingStyle && (
                          <div className="py-2.5 space-y-1">
                            <dt className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                              Editing style
                            </dt>
                            <dd className="text-xs sm:text-sm text-ink leading-relaxed break-words [overflow-wrap:anywhere]">
                              {sample.editingStyle}
                            </dd>
                          </div>
                        )}
                      </dl>
                    </div>

                    {techniques.length > 0 && (
                      <div className="pt-4 border-t border-line space-y-2">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                          Techniques used
                        </p>
                        <ul className="flex flex-wrap gap-1.5">
                          {techniques.map((tech) => (
                            <li
                              key={tech}
                              className="border border-line bg-surface px-2.5 py-0.5 font-mono text-[11px] text-ink"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      )}

      {/* Next Navigation CTA */}
      <div className="mt-12 pt-8 border-t border-line flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          Need video edits for social campaigns, promos, or YouTube content?
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/social-media"
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 border border-line-strong text-ink font-mono text-xs uppercase tracking-wide hover:bg-surface transition-colors"
          >
            <span>Social Media Work</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 bg-invert-bg text-invert-fg font-mono text-xs uppercase tracking-wide hover:opacity-85 transition-opacity"
          >
            <span>Inquire About Editing</span>
          </Link>
        </div>
      </div>
    </Section>
  )
}
