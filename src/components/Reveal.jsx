import { motion, useReducedMotion } from 'motion/react'
import { EASE, DURATION, VIEWPORT } from '../lib/motion'

export default function Reveal({
  children,
  delay = 0,
  y = 20,
  variant = 'up', // 'up' | 'scale' | 'left' | 'right'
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

  if (variant === 'scale') {
    initial = { opacity: 0, y: Math.min(y, 18), scale: 0.975 }
    target = { opacity: 1, y: 0, scale: 1 }
  } else if (variant === 'left') {
    initial = { opacity: 0, x: -18 }
    target = { opacity: 1, x: 0 }
  } else if (variant === 'right') {
    initial = { opacity: 0, x: 18 }
    target = { opacity: 1, x: 0 }
  }

  return (
    <Component
      initial={initial}
      whileInView={target}
      viewport={VIEWPORT}
      transition={{ duration: DURATION.base, delay, ease: EASE }}
      className={className}
    >
      {children}
    </Component>
  )
}
