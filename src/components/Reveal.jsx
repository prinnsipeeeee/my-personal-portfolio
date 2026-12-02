import { motion, useReducedMotion } from 'motion/react'
import { EASE_OUT_EXPO, DURATION, VIEWPORT } from '../lib/motion'

export default function Reveal({
  children,
  delay = 0,
  y = 52,
  variant = 'up', // 'up' | 'scale' | 'left' | 'right' | 'image'
  className = '',
  as = 'div',
}) {
  const shouldReduceMotion = useReducedMotion()
  const Component = motion[as] || motion.div

  if (shouldReduceMotion) {
    const Tag = as
    return <Tag className={className}>{children}</Tag>
  }

  let initial = { opacity: 0, y }
  let target = { opacity: 1, y: 0 }
  let duration = DURATION.base

  if (variant === 'scale') {
    initial = { opacity: 0, y: Math.max(y, 64), scale: 0.88 }
    target = { opacity: 1, y: 0, scale: 1 }
    duration = 0.76
  } else if (variant === 'left') {
    initial = { opacity: 0, x: -60, scale: 0.93 }
    target = { opacity: 1, x: 0, scale: 1 }
    duration = 0.76
  } else if (variant === 'right') {
    initial = { opacity: 0, x: 60, scale: 0.93 }
    target = { opacity: 1, x: 0, scale: 1 }
    duration = 0.76
  } else if (variant === 'image') {
    initial = { opacity: 0, y: 44, scale: 1.1 }
    target = { opacity: 1, y: 0, scale: 1 }
    duration = 0.84
  }

  return (
    <Component
      initial={initial}
      whileInView={target}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </Component>
  )
}
