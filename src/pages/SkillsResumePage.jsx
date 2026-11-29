import { Link } from 'react-router-dom'
import { Download, ArrowRight } from 'lucide-react'
import { profileData } from '../data/profile'
import { skillsData } from '../data/skills'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import Stack from '../components/Stack'
import Experience from '../components/Experience'

export default function SkillsResumePage() {
  const pillars = skillsData.pillars || []

  return (
    <>
      {/* Top Digital CV & Core 3-Pillar Capabilities */}
      <Section
        id="skills-resume"
        label="skills & resume"
        heading="Capabilities &"
        headingAccent="digital CV."
        headingLevel="h1"
        description="A clear, honest breakdown of my technical, creative, and professional capabilities—alongside my formal training, experience, and downloadable CV."
      >
        {/* Prominent Downloadable CV Card */}
        <div className="mb-12 border border-line-strong bg-surface/50 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">
              Curriculum Vitae · PDF
            </p>
            <p className="font-display text-lg font-semibold text-ink">
              {profileData.name} — {profileData.identityLine}
            </p>
            <p className="text-xs sm:text-sm text-muted">
              {profileData.location} · {profileData.email}
            </p>
          </div>

          {profileData.cvPath && (
            <a
              href={profileData.cvPath}
              download
              data-testid="resume-download-cv"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 bg-invert-bg text-invert-fg font-mono text-xs uppercase tracking-wide hover:opacity-85 transition-opacity shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>
          )}
        </div>

        {/* Organized 3 Pillars: Technical, Creative, Professional */}
        <div className="space-y-10" data-testid="skills-pillars">
          {pillars.map((pillar, idx) => (
            <Reveal key={pillar.id} delay={idx * 0.04}>
              <div
                data-testid={`skill-pillar-${pillar.id}`}
                className="border-t border-line pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                <div className="lg:col-span-4 space-y-2 min-w-0">
                  <p className="font-mono text-[11px] text-subtle tabular-nums">
                    {pillar.num}
                  </p>
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                    {pillar.label}
                  </h2>
                  <p className="text-sm text-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
                  {pillar.items.map((item) => (
                    <li
                      key={item.name}
                      className="border border-line bg-canvas p-4 space-y-1.5 min-w-0"
                    >
                      <h3 className="font-display text-sm sm:text-base font-semibold text-ink break-words [overflow-wrap:anywhere]">
                        {item.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted leading-relaxed break-words [overflow-wrap:anywhere]">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Supporting Tools & Technologies */}
      <Stack headingLevel="h2" />

      {/* Formal Web Dev Experience, Education & Certifications */}
      <Experience />

      {/* Cross-link to Other Work Experiences & Contact */}
      <section className="py-12 bg-canvas">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="border border-line p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="font-display text-base sm:text-lg font-semibold text-ink">
                Also see my hands-on non-IT roles
              </p>
              <p className="text-sm text-muted">
                Kiddie Pool Playground Organizer, Live Seller, and Tricycle Driver—showcasing real-world reliability and people skills.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/other-experience"
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 border border-line-strong text-ink font-mono text-xs uppercase tracking-wide hover:bg-surface transition-colors"
              >
                <span>Other Work Experiences</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 bg-invert-bg text-invert-fg font-mono text-xs uppercase tracking-wide hover:opacity-85 transition-opacity"
              >
                <span>Contact Me</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
