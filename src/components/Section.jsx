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
      ? 'text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1]'
      : 'text-2xl sm:text-3xl leading-[1.15]'

  return (
    <section
      id={id}
      className={`relative scroll-mt-20 lg:scroll-mt-8 py-12 sm:py-16 border-b border-line ${textureClass} ${className}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {(label || heading) && (
          <Reveal className="mb-8 sm:mb-10">
            {label && (
              <p className="font-mono text-xs tracking-wider text-muted mb-2.5">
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
              <p className="mt-3 max-w-2xl text-sm sm:text-[15px] text-muted leading-relaxed">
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
