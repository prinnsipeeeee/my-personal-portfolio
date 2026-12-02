/**
 * Reusable Motion Constants & Variants (motion/react)
 * Bold, smooth compositor-friendly choreography with clear visual presence.
 */

export const EASE = [0.22, 1, 0.36, 1]
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]

export const DURATION = {
  fast: 0.24,
  base: 0.64,
  slow: 0.82,
}

export const STAGGER = {
  tight: 0.07,
  base: 0.1,
}

export const SPRING = {
  type: 'spring',
  stiffness: 380,
  damping: 32,
  mass: 0.85,
}

export const VIEWPORT = {
  once: true,
  amount: 'some',
}

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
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
      staggerChildren: 0.09,
      delayChildren: 0.04,
    },
  },
}

export const sectionRuleDraw = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.65,
      ease: EASE_OUT_EXPO,
    },
  },
}

export const sectionEyebrow = {
  hidden: { opacity: 0, x: -36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.56,
      ease: EASE_OUT_EXPO,
    },
  },
}

export const sectionHeadline = {
  hidden: { opacity: 0, y: '100%' },
  visible: {
    opacity: 1,
    y: '0%',
    transition: {
      duration: 0.72,
      ease: EASE_OUT_EXPO,
    },
  },
}

export const sectionDescription = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.58,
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
