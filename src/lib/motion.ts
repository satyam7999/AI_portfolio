// ─── Shared motion constants & helpers ─────────────────────────────────────

/** Mutable cubic-bezier tuples so framer-motion's types are happy. */
export const EASE_OUT_EXPO: [number, number, number, number] = [
  0.16, 1, 0.3, 1,
];
export const EASE_OUT_QUINT: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];
export const EASE_OUT_CUBIC: [number, number, number, number] = [
  0.33, 1, 0.68, 1,
];
export const EASE_IN_OUT_CUBIC: [number, number, number, number] = [
  0.65, 0, 0.35, 1,
];

export const SPRING_GENTLE = {
  type: "spring" as const,
  stiffness: 100,
  damping: 20,
  mass: 0.8,
};

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 300,
  damping: 25,
  mass: 0.5,
};

export const VIEWPORT_ONCE = { once: true, amount: 0.2 } as const;

export const staggerContainer = (stagger = 0.08) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren: 0.1,
    },
  },
});

export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT_EXPO },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: EASE_OUT_CUBIC },
  },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: EASE_OUT_EXPO },
  },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: EASE_OUT_EXPO },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: EASE_OUT_EXPO },
  },
};
