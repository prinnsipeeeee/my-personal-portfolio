import { useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme()
  const shouldReduceMotion = useReducedMotion()
  const [pulseCount, setPulseCount] = useState(0)

  const handleClick = (event) => {
    if (!shouldReduceMotion) {
      setPulseCount((c) => c + 1)
    }
    toggleTheme(event)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      data-testid="theme-toggle"
      className={`theme-toggle-btn group relative overflow-hidden inline-flex items-center justify-center min-w-[38px] min-h-[38px] px-2.5 py-1.5 border border-line bg-canvas text-muted hover:text-ink hover:border-line-strong active:scale-90 transition-all duration-200 ${className}`}
    >
      {/* Expanding inner monochrome ripple burst on click */}
      {pulseCount > 0 && !shouldReduceMotion && (
        <span
          key={`ring-${pulseCount}`}
          aria-hidden="true"
          className="theme-toggle-ring pointer-events-none absolute inset-0 rounded-full border-2 border-ink/70"
        />
      )}

      {/* Animated Sun <-> Moon morph & rotation */}
      <span
        key={shouldReduceMotion ? 'static' : `icon-${isDark ? 'dark' : 'light'}-${pulseCount}`}
        className={
          shouldReduceMotion
            ? 'inline-flex items-center justify-center'
            : `inline-flex items-center justify-center transition-transform duration-300 ease-out group-hover:rotate-45 group-hover:scale-110 ${
                pulseCount > 0 ? 'theme-icon-morph' : ''
              }`
        }
      >
        {isDark ? (
          <Sun className="w-4 h-4" aria-hidden="true" />
        ) : (
          <Moon className="w-4 h-4" aria-hidden="true" />
        )}
      </span>
    </button>
  )
}
