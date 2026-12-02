/**
 * Reusable Motion Constants & Variants (motion/react)
 * Bold, smooth compositor-friendly choreography with clear visual presence.
 */

export const EASE = [0.22, 1, 0.36, 1]
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]

export const DURATION = {
  fast: 0.26,
  base: 0.72,
  slow: 0.9,
}

export const STAGGER = {
  tight: 0.1,
  base: 0.16,
}

export const SPRING = {
  type: 'spring',
  stiffness: 360,
  damping: 30,
  mass: 0.9,
}

export const VIEWPORT = {
  once: true,
  amount: 'some',
}

export const fadeUp = {
  hidden: { opacity: 0, y: 52 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.base,
      ease: EASE_OUT_EXPO,
    },
  },
}

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: STAGGER.base,
    },
  },
}

export const sectionBorderSweep = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: DURATION.slow,
      ease: EASE_OUT_EXPO,
    },
  },
}

export const sectionHeaderContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
}

export const sectionRuleDraw = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.74,
      ease: EASE_OUT_EXPO,
    },
  },
}

export const sectionEyebrow = {
  hidden: { opacity: 0, x: -48 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.64,
      ease: EASE_OUT_EXPO,
    },
  },
}

export const sectionHeadline = {
  hidden: { opacity: 0, y: '108%' },
  visible: {
    opacity: 1,
    y: '0%',
    transition: {
      duration: 0.82,
      ease: EASE_OUT_EXPO,
    },
  },
}

export const sectionDescription = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.66,
      ease: EASE,
    },
  },
}

export const sectionDividerSweep = {
  hidden: { scaleX: 0, opacity: 0.2 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: DURATION.slow,
      ease: EASE_OUT_EXPO,
    },
  },
}
