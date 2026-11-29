import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Download, Mail } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { profileData } from '../data/profile'
import { projectsData, getProjectImages } from '../data/projects'
import { EASE, DURATION } from '../lib/motion'
import Section from '../components/Section'
import Reveal from '../components/Reveal'

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion()
  const isAvailable = profileData.availability?.open
  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 2)

  const itemProps = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: DURATION.base, delay, ease: EASE },
        }

  return (
    <>
      {/* Hero Introduction */}
      <section
        id="home"
        className="relative border-b border-line bg-dot-grid"
      >
        <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16 lg:py-20">
          {/* Eyebrow & Availability */}
          <motion.div
            {...itemProps(0)}
            className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8"
          >
            <span className="font-mono text-xs tracking-wider text-muted">
              // personal portfolio &amp; digital cv
            </span>

            {profileData.availability?.label && (
              <span className="inline-flex items-center gap-2 border border-line bg-canvas px-3 py-1 font-mono text-[11px] text-ink">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  {isAvailable && !shouldReduceMotion && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ink opacity-50" />
                  )}
                  <span
                    className={`relative inline-flex rounded-full h-1.5 w-1.5 ${
                      isAvailable ? 'bg-ink' : 'border border-muted bg-transparent'
                    }`}
                  />
                </span>
                <span>
                  {isAvailable
                    ? profileData.availability.label
                    : profileData.availability.closedLabel}
                </span>
              </span>
            )}
          </motion.div>

          {/* Primary Name & Broad Professional Identity */}
          <motion.div {...itemProps(0.05)}>
            <h1 className="font-display tracking-tighter text-ink leading-[1.08]">
              <span className="block uppercase text-[clamp(2.6rem,7.8vw,5.75rem)] font-bold">
                {profileData.firstName}{' '}
                <span className="font-medium text-muted">{profileData.lastName}</span>
              </span>
              <span className="block mt-4 font-mono text-xs sm:text-sm tracking-wide uppercase text-ink">
                {profileData.identityLine}
              </span>
            </h1>
          </motion.div>

          {/* Editorial Overview Statement */}
          <motion.p
            {...itemProps(0.1)}
            className="mt-6 max-w-2xl font-serif-accent italic text-2xl sm:text-3xl md:text-4xl text-muted leading-snug"
          >
            {profileData.taglinePrefix}{' '}
            <span className="text-ink">{profileData.taglineAccent}</span>{' '}
            {profileData.taglineSuffix}
          </motion.p>

          {/* Employer-Focused Primary Actions */}
          <motion.div
            {...itemProps(0.15)}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/web-development"
              data-testid="home-cta-work"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 bg-invert-bg text-invert-fg font-mono text-xs tracking-wide uppercase hover:opacity-85 transition-opacity duration-150"
            >
              <span>Explore Web Work</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              to="/skills-resume"
              data-testid="home-cta-resume"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 border border-line-strong bg-canvas text-ink font-mono text-xs tracking-wide uppercase hover:bg-surface transition-colors duration-150"
            >
              <span>Skills &amp; Digital CV</span>
            </Link>

            {profileData.cvPath && (
              <a
                href={profileData.cvPath}
                download
                data-testid="home-cta-cv"
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 border border-line bg-canvas text-muted hover:text-ink hover:border-line-strong font-mono text-xs tracking-wide uppercase transition-colors duration-150"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            )}

            <Link
              to="/contact"
              data-testid="home-cta-contact"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 border border-line bg-canvas text-muted hover:text-ink hover:border-line-strong font-mono text-xs tracking-wide uppercase transition-colors duration-150"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Contact</span>
            </Link>
          </motion.div>

          {/* Snapshot Highlights Grid */}
          <motion.dl
            {...itemProps(0.2)}
            className="mt-14 pt-8 border-t border-line grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {profileData.highlights.map((item) => (
              <div key={item.label} className="space-y-1 min-w-0">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                  {item.label}
                </dt>
                <dd className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink">
                  {item.value}
                </dd>
                <dd className="text-xs text-muted leading-snug">{item.detail}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* Portfolio Pages Directory */}
      <Section
        id="portfolio-overview"
        label="explore portfolio"
        heading="Everything organized by"
        headingAccent="dedicated page."
        description="Jump straight to the work, skills, or experience most relevant to your team—no endless scrolling."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="home-directory">
          {profileData.directoryCards.map((card, idx) => (
            <Reveal key={card.to} delay={Math.min(idx * 0.04, 0.16)}>
              <Link
                to={card.to}
                data-testid={`directory-card-${card.to.replace('/', '')}`}
                className="group flex flex-col justify-between h-full p-6 border border-line bg-canvas hover:border-line-strong hover:bg-surface/40 transition-colors duration-150"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-subtle">
                    <span className="tabular-nums">{card.num}</span>
                    <span>{card.meta}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                    {card.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {card.subtitle}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-line flex items-center justify-between font-mono text-xs text-muted group-hover:text-ink transition-colors duration-150">
                  <span>{card.cta}</span>
                  <ArrowUpRight
                    className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-150"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Featured Web Projects Preview */}
      {featuredProjects.length > 0 && (
        <Section
          id="featured-highlights"
          label="selected highlights"
          heading="Recent live"
          headingAccent="client sites."
          description="A quick glimpse of recent production front-end projects. Visit the Web Development page to explore all 9 projects and full screen galleries."
          texture="grid"
          className="border-b-0"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project) => {
              const cover = getProjectImages(project)[0]?.src
              return (
                <article
                  key={project.id}
                  className="group border border-line bg-canvas hover:border-line-strong transition-colors duration-150 overflow-hidden flex flex-col"
                >
                  {cover && (
                    <div className="aspect-[16/10] bg-surface border-b border-line overflow-hidden">
                      <img
                        src={cover}
                        alt={`${project.title} preview`}
                        width={800}
                        height={500}
                        loading="lazy"
                        decoding="async"
                        className="block w-full h-full object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                        {project.role} · {project.year}
                      </p>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-line flex items-center justify-between font-mono text-xs">
                      <Link
                        to="/web-development"
                        className="inline-flex items-center gap-1.5 text-ink hover:underline"
                      >
                        <span>Inspect in Web Dev</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-muted hover:text-ink"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-line bg-canvas p-5 sm:p-6">
            <div className="space-y-1">
              <p className="font-display text-base sm:text-lg font-semibold text-ink">
                Looking for someone adaptable across web, creative, or team roles?
              </p>
              <p className="text-sm text-muted">
                Review my complete digital CV or send a quick message directly.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/web-development"
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 border border-line-strong text-ink font-mono text-xs uppercase tracking-wide hover:bg-surface transition-colors"
              >
                <span>All 9 Web Projects</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 bg-invert-bg text-invert-fg font-mono text-xs uppercase tracking-wide hover:opacity-85 transition-opacity"
              >
                <span>Contact Me</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Section>
      )}
    </>
  )
}
