/**
 * Reusable Motion Constants & Variants (motion/react)
 * Compositor-friendly transform and opacity choreography with editorial pacing.
 */

export const EASE = [0.22, 1, 0.36, 1]
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]

export const DURATION = {
  fast: 0.2,
  base: 0.46,
  slow: 0.62,
}

export const STAGGER = {
  tight: 0.045,
  base: 0.075,
}

export const SPRING = {
  type: 'spring',
  stiffness: 420,
  damping: 36,
  mass: 0.8,
}

export const VIEWPORT = {
  once: true,
  amount: 'some',
}

export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.base,
      ease: EASE,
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

export const sectionHeaderContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.02,
    },
  },
}

export const sectionRuleDraw = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 0.52,
      ease: EASE_OUT_EXPO,
    },
  },
}

export const sectionEyebrow = {
  hidden: { opacity: 0, x: -14 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.42,
      ease: EASE,
    },
  },
}

export const sectionHeadline = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.58,
      ease: EASE_OUT_EXPO,
    },
  },
}

export const sectionDescription = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.44,
      ease: EASE,
    },
  },
}

export const sectionDividerSweep = {
  hidden: { scaleX: 0, opacity: 0.25 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: DURATION.slow,
      ease: EASE_OUT_EXPO,
    },
  },
}
