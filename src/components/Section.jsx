import Reveal from './Reveal'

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
  const textureClass =
    texture === 'dots'
      ? 'bg-dot-grid'
      : texture === 'grid'
        ? 'bg-hairline-grid'
        : ''

  const HeadingTag = headingLevel === 'h1' ? 'h1' : 'h2'
  const headingSizeClass =
    headingLevel === 'h1'
      ? 'text-3xl sm:text-4xl lg:text-5xl leading-[1.1]'
      : 'text-3xl sm:text-4xl leading-[1.15]'

  return (
    <section
      id={id}
      className={`relative scroll-mt-20 lg:scroll-mt-8 py-16 sm:py-24 border-b border-line ${textureClass} ${className}`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12">
        {(label || heading) && (
          <Reveal className="mb-10 sm:mb-12">
            {label && (
              <p className="font-mono text-xs tracking-wider text-muted mb-3">
                // {label}
              </p>
            )}
            {heading && (
              <HeadingTag
                className={`font-display font-semibold tracking-tight text-ink ${headingSizeClass}`}
              >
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
              </HeadingTag>
            )}
            {description && (
              <p className="mt-3.5 max-w-2xl text-sm sm:text-base text-muted leading-relaxed">
                {description}
              </p>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  )
}
