// One easing curve for the whole site: a long, soft "expo out"
const ease = [0.22, 1, 0.36, 1];

// Reduced motion: no travel, just appear
const noMotion = {
  opacity: 0.01,
  y: 0,
  x: 0,
};

// Navigation animations //

// Full-screen mobile menu: opens as a circle from the menu button
export const menubarVariants = {
  open: {
    clipPath: 'circle(150% at calc(100% - 4.6rem) 4rem)',
    transition: { duration: 0.8, ease },
  },
  closed: {
    clipPath: 'circle(0rem at calc(100% - 4.6rem) 4rem)',
    transition: { delay: 0.25, duration: 0.6, ease },
  },
};

// Menu parent / slide-up stagger
export const menuVariants = {
  open: {
    transition: { staggerChildren: 0.06, delayChildren: 0.2 },
  },
  closed: {
    transition: { staggerChildren: 0.04, staggerDirection: -1 },
  },
};

// Menu child / slide-up opacity
export const menuItemVariants = {
  open: {
    y: 0,
    visibility: 'visible',
    opacity: 1,
    transition: { duration: 0.6, ease },
  },
  closed: {
    y: 24,
    visibility: 'hidden',
    opacity: 0,
    transition: { duration: 0.3, ease },
  },
};

// Hero animations //

// Hero text box
export const parentHeroTextVariants = {
  noMotion: noMotion,
  hidden: { opacity: 0.01 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.35,
      staggerChildren: 0.12,
    },
  },
};

// Hero text box children
export const childHeroTextVariants = {
  hidden: { opacity: 0.01, y: '2.4rem' },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, ease },
  },
};

// Sidebar animations //

// Icon hover
export const socialIconVariants = {
  hidden: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease },
  },
  visible: {
    opacity: 1,
    y: '-.3rem',
    transition: { duration: 0.3, ease },
  },
};

// List fade-in
export const socialListVariants = {
  noMotion: noMotion,
  hidden: { opacity: 0.01, y: '1rem' },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 1.4, duration: 1.2, ease },
  },
};

// Section reveal (About, Experience, Posts) //
export const picturesTextVariants = {
  noMotion: noMotion,
  hidden: { opacity: 0.01, y: '3.2rem' },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, ease },
  },
};

// Technology animations //

// Parent skills ul
export const parentTechnologyVariants = {
  noMotion: noMotion,
  hidden: { opacity: 0.01 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.035,
    },
  },
};

// Child skills li
export const childTechnologyVariants = {
  hidden: { opacity: 0.01, y: '1.2rem' },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease },
  },
};

// Project animations //
// Both directions now rise into place; the names are kept for the callers.
const projectReveal = {
  noMotion: noMotion,
  hidden: { opacity: 0.01, y: '4rem' },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.1, ease },
  },
};
export const projectSlideRightVariants = projectReveal;
export const projectSlideLeftVariants = projectReveal;

// More Projects animations //

// Show more / show less button
export const buttonVariant = {
  noMotion: noMotion,
  hidden: { opacity: 0, y: '1rem' },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, delay: 0.3, ease },
  },
  exit: {
    y: '1rem',
    opacity: 0,
    transition: { duration: 0.3, ease },
  },
};

// Parent Project Gallery Section
export const parentProjectVariants = {
  noMotion: noMotion,
  hidden: { opacity: 0.01 },
  visible: {
    opacity: 1,
    transition: {
      delay: 0.1,
      delayChildren: 0.2,
      staggerChildren: 0.08,
    },
  },
  exit: {
    transition: {
      delayChildren: 0.05,
      staggerChildren: 0.05,
    },
  },
};

// Child Project Gallery Cards
export const childProjectVariants = {
  hidden: { opacity: 0.01, y: '2rem' },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
  exit: {
    opacity: 0,
    y: '1rem',
    transition: { duration: 0.3, ease },
  },
};

// Recommendations animations //

// Parent recommendations ul - staggers the cards in
export const parentRecommendationVariants = {
  noMotion: noMotion,
  hidden: { opacity: 0.01 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.1,
      staggerChildren: 0.12,
    },
  },
};

// Child recommendation card - rises into place
export const childRecommendationVariants = {
  noMotion: noMotion,
  hidden: { opacity: 0.01, y: '3rem' },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease },
  },
};

// Inner card elements - fade in after their card has arrived
export const recommendationDetailVariants = {
  noMotion: noMotion,
  hidden: { opacity: 0.01, y: '0.8rem' },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.2, duration: 0.7, ease },
  },
};

// Decorative quote mark
export const quoteMarkVariants = {
  noMotion: { opacity: 0.9, scale: 1 },
  hidden: { opacity: 0.01, scale: 0.8 },
  visible: {
    opacity: 0.9,
    scale: 1,
    transition: { delay: 0.2, duration: 0.7, ease },
  },
};

// Extra posts revealed by the Posts show more button
export const extraPostsVariants = {
  noMotion: noMotion,
  hidden: { opacity: 0.01, y: '-1.2rem' },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease, staggerChildren: 0.1 },
  },
  exit: {
    opacity: 0,
    y: '-1.2rem',
    transition: { duration: 0.3, ease },
  },
};
