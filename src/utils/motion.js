export const MECHANICAL_EASE = [0.22, 1, 0.36, 1];

export const ROUTE_TRANSITION = {
  duration: 0.22,
  ease: MECHANICAL_EASE,
};

export const LAYOUT_TRANSITION = {
  duration: 0.24,
  ease: MECHANICAL_EASE,
};

export const MODAL_TRANSITION = {
  duration: 0.2,
  ease: MECHANICAL_EASE,
};

export const TOAST_TRANSITION = {
  duration: 0.18,
  ease: MECHANICAL_EASE,
};

export const TAP_SCALE = {
  scale: 0.98,
};

export const TAP_TRANSITION = {
  duration: 0.12,
  ease: MECHANICAL_EASE,
};

export const SCROLL_REVEAL = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.28, ease: MECHANICAL_EASE },
};

export const HERO_CONTAINER_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

export const HERO_ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.26,
      ease: MECHANICAL_EASE,
    },
  },
};
