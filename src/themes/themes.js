// Base
const bpSize = {
  mobileS: '20.65em', //330px
  mobileM: '25em', //400px
  mobileL: '30em', //480px
  tabletS: '37.5em', //600px
  tabletL: '48em', //768px
  desktopXS: '56.25em', //900px
  desktopS: '67.5em', //1080px
  desktopM: '75em', //1200px
  desktopL: '87.5em', //1400px
};

const fonts = {
  // Body and UI
  primary: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
  // Display headings (the original brush face)
  secondary: "GazeNozarashi, system-ui, cursive",
  // Japanese text
  tertiary: "'Zen Kurenaido', 'Hiragino Sans', 'Yu Gothic', sans-serif",
  // Small labels, numbers and metadata
  mono: "'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace",
};

export const base = {
  fonts,
  bp: {
    mobileS: `only screen and (max-width: ${bpSize.mobileS})`,
    mobileM: `only screen and (max-width: ${bpSize.mobileM})`,
    mobileL: `only screen and (max-width: ${bpSize.mobileL})`,
    tabletS: `only screen and (max-width: ${bpSize.tabletS})`,
    tabletL: `only screen and (max-width: ${bpSize.tabletL})`,
    desktopXS: `only screen and (max-width: ${bpSize.desktopXS})`,
    desktopS: `only screen and (max-width: ${bpSize.desktopS})`,
    desktopM: `only screen and (max-width: ${bpSize.desktopM})`,
    desktopL: `only screen and (max-width: ${bpSize.desktopL})`,
  },
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
  radius: { sm: '0.6rem', md: '1rem', lg: '1.6rem' },
};

// Shared palette: black, charcoal, off-white, muted grey and a vermilion accent
// taken from Tokyo Tower.
const ink = '#0a0a0b';
const offWhite = '#f3f1ec';
const accent = '#e5483d';

// Text that sits directly on the photographic backdrop is always light: the
// backdrop is dark in both themes. Only surfaces (cards, panels) change.
const onBackdrop = {
  text: offWhite,
  muted: 'rgba(243, 241, 236, 0.72)',
  faint: 'rgba(243, 241, 236, 0.45)',
  line: 'rgba(243, 241, 236, 0.18)',
};

const buildTheme = surface => ({
  mode: surface.mode,
  ink,
  accent,
  onBackdrop,
  surface,
  backdrop: surface.backdrop,

  // Compatibility aliases for the original token names
  primary: {
    h1: onBackdrop.text,
    p: 'inherit',
    span: 'inherit',
    li: 'inherit',
    link: 'inherit',
    navigationBars: onBackdrop.text,
    scrollbarThumb: 'rgba(243, 241, 236, 0.35)',
    scrollbarThumbHover: 'rgba(243, 241, 236, 0.6)',
    scrollbarTrack: 'transparent',
    footerContentBg: 'transparent',
    h2: onBackdrop.text,
    navLinkHover: accent,
    h3: 'inherit',
    h4: 'inherit',
    skillLiText: surface.chipText,
    linkHover: accent,
    skillLiBg: surface.chipBg,
    projectDescBg: surface.bg,
    body: ink,
    main: 'transparent',
  },
  tertiary: {
    textSelection: accent,
    focusOutline: accent,
    sunShadow: accent,
    linkBorder: accent,
    sidebarBorder: onBackdrop.line,
    projectBorder: accent,
    navigationBorder: onBackdrop.line,
  },
  neutrals: {
    footerText: onBackdrop.text,
    aboutBackdrop: 'transparent',
    imageBorder: surface.border,
    textSelectionColor: '#ffffff',
  },
});

// Night: charcoal glass panels over a darker scrim
export const darkTheme = buildTheme({
  mode: 'dark',
  bg: 'rgba(16, 16, 18, 0.62)',
  bgSolid: '#141416',
  bgHover: 'rgba(24, 24, 27, 0.78)',
  text: '#ece9e3',
  muted: 'rgba(236, 233, 227, 0.66)',
  border: 'rgba(255, 255, 255, 0.09)',
  borderHover: 'rgba(255, 255, 255, 0.2)',
  chipBg: 'rgba(255, 255, 255, 0.06)',
  chipText: 'rgba(236, 233, 227, 0.86)',
  shadow: '0 2.4rem 6rem -2.4rem rgba(0, 0, 0, 0.7)',
  backdrop: { scrim: 0.58, vignette: 0.75 },
});

// Day: off-white paper panels over a lighter scrim, so more of the city shows
export const lightTheme = buildTheme({
  mode: 'light',
  bg: 'rgba(245, 243, 238, 0.9)',
  bgSolid: '#f5f3ee',
  bgHover: 'rgba(250, 249, 246, 0.96)',
  text: '#141416',
  muted: '#55545b',
  border: 'rgba(20, 20, 22, 0.08)',
  borderHover: 'rgba(20, 20, 22, 0.2)',
  chipBg: 'rgba(20, 20, 22, 0.05)',
  chipText: '#2b2b30',
  shadow: '0 2.4rem 6rem -2.4rem rgba(0, 0, 0, 0.55)',
  backdrop: { scrim: 0.42, vignette: 0.6 },
});
