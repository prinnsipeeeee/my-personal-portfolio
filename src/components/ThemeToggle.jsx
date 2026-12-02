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
      className={`group relative overflow-hidden inline-flex items-center justify-center min-w-[36px] min-h-[36px] px-2.5 py-1.5 border border-line text-muted hover:text-ink hover:border-line-strong transition-colors duration-150 ${className}`}
    >
      {pulseCount > 0 && !shouldReduceMotion && (
        <span
          key={pulseCount}
          aria-hidden="true"
          className="theme-toggle-ring pointer-events-none absolute inset-0 rounded-full border border-ink/50"
        />
      )}
      <span
        className={
          shouldReduceMotion
            ? 'inline-flex items-center justify-center'
            : 'inline-flex items-center justify-center transition-transform duration-300 ease-out group-hover:rotate-12 group-active:scale-90'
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
