import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { otherExperienceData } from '../data/otherExperience'
import Section from '../components/Section'
import Reveal from '../components/Reveal'

export default function OtherExperiencePage({ data = otherExperienceData }) {
  const roles = Array.isArray(data?.roles) ? data.roles : []

  return (
    <Section
      id="other-experience"
      label="other work experiences"
      heading="Real-world work,"
      headingAccent="transferable grit."
      headingLevel="h1"
      description={data?.intro}
      texture="dots"
      className="border-b-0"
    >
      <div className="space-y-8" data-testid="other-experience-list">
        {roles.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 0.05}>
            <article
              data-testid={`other-role-${item.id}`}
              className="border border-line bg-canvas p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left: Role Title, Category, Summary & Takeaway */}
                <div className="lg:col-span-5 space-y-4 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-subtle">
                    <span className="tabular-nums">
                      {item.num} · {item.category}
                    </span>
                    {item.period && <span>{item.period}</span>}
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink leading-tight">
                    {item.role}
                  </h2>

                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {item.summary}
                  </p>

                  {item.takeaway && (
                    <blockquote className="border-l-2 border-ink pl-4 py-1 text-xs sm:text-sm text-ink italic leading-relaxed">
                      “{item.takeaway}”
                    </blockquote>
                  )}
                </div>

                {/* Right: Key Responsibilities & Transferable Skills */}
                <div className="lg:col-span-7 lg:border-l lg:border-line lg:pl-8 space-y-6 min-w-0">
                  {item.responsibilities?.length > 0 && (
                    <div className="space-y-2.5">
                      <h3 className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                        Key responsibilities
                      </h3>
                      <ul className="space-y-2 text-sm text-muted leading-relaxed">
                        {item.responsibilities.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5">
                            <span className="font-mono text-subtle shrink-0" aria-hidden="true">
                              —
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {item.skillsGained?.length > 0 && (
                    <div className="pt-4 border-t border-line space-y-2.5">
                      <h3 className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                        Skills &amp; habits built
                      </h3>
                      <ul className="flex flex-wrap gap-2">
                        {item.skillsGained.map((skill) => (
                          <li
                            key={skill}
                            className="border border-line bg-surface px-3 py-1 font-mono text-[11px] text-ink"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Next Step CTA */}
      <div className="mt-12 border border-line bg-canvas p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="font-display text-base sm:text-lg font-semibold text-ink">
            Ready to review all capabilities in one place?
          </p>
          <p className="text-sm text-muted">
            View my organized Skills &amp; Digital CV or download the PDF copy directly.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/skills-resume"
            className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 bg-invert-bg text-invert-fg font-mono text-xs uppercase tracking-wide hover:opacity-85 transition-opacity"
          >
            <span>Skills &amp; Digital CV</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2.5 border border-line-strong text-ink font-mono text-xs uppercase tracking-wide hover:bg-surface transition-colors"
          >
            <span>Contact Me</span>
          </Link>
        </div>
      </div>
    </Section>
  )
}
