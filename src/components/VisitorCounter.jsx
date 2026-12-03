import { Eye, EyeOff } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useVisits } from '../context/VisitContext'
import { formatVisitCount } from '../lib/visits'
import { DURATION, EASE, SPRING } from '../lib/motion'

export default function VisitorCounter({ idSuffix = 'desktop', className = '' }) {
  const { count, source, loading, visible, toggleVisible } = useVisits()
  const shouldReduceMotion = useReducedMotion()
  const panelId = `visitor-counter-panel-${idSuffix}`

  return (
    <div className={`border border-line bg-surface/40 ${className}`}>
      <button
        type="button"
        onClick={toggleVisible}
        aria-expanded={visible}
        aria-controls={panelId}
        data-testid="visitor-counter-toggle"
        className="w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-muted hover:text-ink transition-colors duration-150"
      >
        <span className="inline-flex items-center gap-2 min-w-0 font-mono text-[11px] tracking-wide">
          {visible ? (
            <Eye className="w-3.5 h-3.5 shrink-0 text-ink" aria-hidden="true" />
          ) : (
            <EyeOff className="w-3.5 h-3.5 shrink-0 text-subtle" aria-hidden="true" />
          )}
          <span className="truncate">Visits</span>
        </span>

        {/* Monochrome Toggle Switch Indicator */}
        <span
          aria-hidden="true"
          className={`relative inline-flex items-center w-8 h-4 border transition-colors duration-200 shrink-0 ${
            visible
              ? 'border-line-strong bg-invert-bg'
              : 'border-line bg-canvas'
          }`}
        >
          <motion.span
            layout={!shouldReduceMotion}
            transition={SPRING}
            className={`block w-2.5 h-2.5 mx-0.5 ${
              visible ? 'ml-auto bg-invert-fg' : 'mr-auto bg-muted'
            }`}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {visible && (
          <motion.div
            id={panelId}
            data-testid="visitor-counter-panel"
            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : DURATION.fast, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="px-3 pb-2.5 pt-2 border-t border-line flex items-baseline justify-between gap-2">
              <div className="min-w-0">
                <span
                  data-testid="visitor-counter-value"
                  className="font-display text-lg font-semibold tracking-tight text-ink tabular-nums"
                >
                  {loading ? '—' : formatVisitCount(count)}
                </span>
                <span className="ml-1.5 font-mono text-[10px] text-muted">
                  {count === 1 ? 'visit' : 'visits'}
                </span>
              </div>

              <span
                data-testid="visitor-counter-source"
                className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-subtle shrink-0"
              >
                <span
                  aria-hidden="true"
                  className={`inline-block w-1.5 h-1.5 rounded-full ${
                    source === 'local' ? 'border border-muted' : 'bg-ink'
                  }`}
                />
                <span>{source === 'local' ? 'Local' : 'Live'}</span>
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
