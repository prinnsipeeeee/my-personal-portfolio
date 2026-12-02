import { motion, useReducedMotion } from 'motion/react'
import {
  VIEWPORT,
  sectionBorderSweep,
  sectionHeaderContainer,
  sectionRuleDraw,
  sectionEyebrow,
  sectionHeadline,
  sectionDescription,
  sectionDividerSweep,
} from '../lib/motion'

export default function Section({
  id,
  label,
  heading,
  headingAccent,
  headingEnd = '',
  headingLevel = 'h2', // Use 'h1' for primary page header on dedicated pages
  description,
  texture = 'none', // 'none' | 'dots' | 'grid'
  className = '',
  children,
}) {
  const shouldReduceMotion = useReducedMotion()

  const textureClass =
    texture === 'dots'
      ? 'bg-dot-grid'
      : texture === 'grid'
        ? 'bg-hairline-grid'
        : ''

  const HeadingTag = headingLevel === 'h1' ? 'h1' : 'h2'
  const MotionHeading = headingLevel === 'h1' ? motion.h1 : motion.h2
  const headingSizeClass =
    headingLevel === 'h1'
      ? 'text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1]'
      : 'text-2xl sm:text-3xl leading-[1.15]'

  const headingContent = (
    <>
      {heading}
      {headingAccent && (
        <>
          {' '}
          <span className="font-serif-accent italic font-normal text-[1.1em]">
            {headingAccent}
          </span>
        </>
      )}
      {headingEnd && <> {headingEnd}</>}
    </>
  )

  return (
    <section
      id={id}
      className={`relative overflow-x-clip scroll-mt-20 lg:scroll-mt-8 py-12 sm:py-16 border-b border-line ${textureClass} ${className}`}
    >
      {/* Full-width top section entrance sweep line */}
      {!shouldReduceMotion && (
        <motion.span
          aria-hidden="true"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={sectionBorderSweep}
          style={{ transformOrigin: '0% 50%' }}
          className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] bg-ink/30"
        />
      )}

      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {(label || heading) &&
          (shouldReduceMotion ? (
            <header className="mb-8 sm:mb-10">
              <div aria-hidden="true" className="h-[2.5px] w-14 bg-ink mb-4" />
              {label && (
                <p className="font-mono text-xs tracking-wider text-muted mb-2.5">
                  // {label}
                </p>
              )}
              {heading && (
                <HeadingTag
                  className={`font-display font-semibold tracking-tight text-ink ${headingSizeClass}`}
                >
                  {headingContent}
                </HeadingTag>
              )}
              {description && (
                <p className="mt-3 max-w-2xl text-sm sm:text-[15px] text-muted leading-relaxed">
                  {description}
                </p>
              )}
              <div aria-hidden="true" className="mt-6 h-px w-full bg-line" />
            </header>
          ) : (
            <motion.header
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              variants={sectionHeaderContainer}
              className="mb-8 sm:mb-10"
            >
              <motion.div
                aria-hidden="true"
                variants={sectionRuleDraw}
                style={{ transformOrigin: '0% 50%' }}
                className="h-[2.5px] w-14 bg-ink mb-4"
              />
              {label && (
                <motion.p
                  variants={sectionEyebrow}
                  className="font-mono text-xs tracking-wider text-muted mb-2.5"
                >
                  // {label}
                </motion.p>
              )}
              {heading && (
                <div className="overflow-hidden pb-2 -mb-2 pr-1.5">
                  <MotionHeading
                    variants={sectionHeadline}
                    className={`font-display font-semibold tracking-tight text-ink ${headingSizeClass}`}
                  >
                    {headingContent}
                  </MotionHeading>
                </div>
              )}
              {description && (
                <motion.p
                  variants={sectionDescription}
                  className="mt-3 max-w-2xl text-sm sm:text-[15px] text-muted leading-relaxed"
                >
                  {description}
                </motion.p>
              )}
              <motion.div
                aria-hidden="true"
                variants={sectionDividerSweep}
                style={{ transformOrigin: '0% 50%' }}
                className="mt-6 h-px w-full bg-line"
              />
            </motion.header>
          ))}
        {children}
      </div>
    </section>
  )
}
