import { createGlobalStyle } from 'styled-components';
import GazeNozarashi from '../../fonts/GazeNozarashi/GazeNozarashi.ttf';

const GlobalStyles = createGlobalStyle`
  /* Heading font */
  @font-face {
    font-family: 'GazeNozarashi';
    src: local('GazeNozarashi'), url(${GazeNozarashi}) format('truetype');
    font-weight: normal;
    font-style: normal;
    font-display: swap;
  }

  *, *::after, *::before {
    margin: 0;
    padding: 0;
    box-sizing: inherit;
  }

  html {
    box-sizing: border-box;
    font-size: 62.5%;
    scroll-behavior: smooth;
    color-scheme: dark;
    background-color: ${({ theme }) => theme.ink};
    -webkit-text-size-adjust: 100%;

    @media ${({ theme }) => theme.bp.desktopL} {
      font-size: 58%;
    }
    @media ${({ theme }) => theme.bp.desktopM} {
      font-size: 56.25%;
    }
    @media ${({ theme }) => theme.bp.desktopXS} {
      font-size: 54%;
    }
  }

  ::selection {
    background-color: ${({ theme }) => theme.accent};
    color: #fff;
  }

  /* Keyboard focus only */
  :focus {
    outline: none;
  }
  :focus-visible {
    outline: 0.2rem solid ${({ theme }) => theme.accent};
    outline-offset: 0.4rem;
    border-radius: 0.2rem;
  }

  /* Scrollbar */
  html {
    scrollbar-gutter: stable;
    scrollbar-width: thin;
    scrollbar-color: ${({ theme }) => theme.primary.scrollbarThumb} transparent;
  }
  ::-webkit-scrollbar {
    width: 1rem;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
  }
  ::-webkit-scrollbar-thumb {
    background-color: ${({ theme }) => theme.primary.scrollbarThumb};
    border: 0.3rem solid transparent;
    background-clip: padding-box;
    border-radius: 1rem;
    &:hover {
      background-color: ${({ theme }) => theme.primary.scrollbarThumbHover};
    }
  }

  body {
    font-family: ${({ theme }) => theme.fonts.primary};
    font-size: 1.6rem;
    min-height: 100vh;
    line-height: 1.6;
    font-weight: 400;
    color: ${({ theme }) => theme.onBackdrop.text};
    background-color: ${({ theme }) => theme.ink};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
    counter-reset: section;
  }

  /* Japanese copy gets a proper Japanese face */
  :lang(ja) {
    font-family: ${({ theme }) => theme.fonts.tertiary};
  }

  main {
    position: relative;
    background-color: transparent;
  }

  img, picture, svg, video {
    display: block;
    max-width: 100%;
  }

  button {
    display: inline-block;
    font-family: inherit;
    color: inherit;
    background: none;
    border: none;
    cursor: pointer;
    line-height: 1;
    font-size: 1.4rem;
    font-weight: 500;
    letter-spacing: 0.02em;
    transition: color 0.3s ${({ theme }) => theme.ease};
    &:hover {
      color: ${({ theme }) => theme.accent};
    }
  }

  h1, h2, h3, h4 {
    font-family: ${({ theme }) => theme.fonts.secondary};
    color: inherit;
    letter-spacing: -0.02em;
    line-height: 1.15;
  }

  h2 {
    font-size: 5.6rem;
    font-weight: 300;
    @media ${({ theme }) => theme.bp.mobileL} {
      font-size: 4rem;
    }
  }

  h3 {
    font-size: 2.4rem;
    font-weight: 500;
  }

  h4 {
    font-size: 1.8rem;
    font-weight: 500;
  }

  p {
    font-family: inherit;
    font-size: 1.6rem;
    font-weight: 400;
    line-height: 1.7;
    letter-spacing: 0.005em;
    color: inherit;
  }

  li {
    list-style-type: none;
    color: inherit;
  }

  /* :where() keeps these defaults at zero specificity, so any component
     style overrides them without selector tricks */
  :where(a:link, a:visited) {
    display: inline-block;
    text-decoration: none;
    color: inherit;
    position: relative;
  }

  :where(a:hover, a:active) {
    color: ${({ theme }) => theme.accent};
    transition: color 0.3s ${({ theme }) => theme.ease};
  }

  @media screen and (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      /* Very short durations means JavaScript that relies on events still works */
      animation-duration: 0.001ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.001ms !important;
      scroll-behavior: auto !important;
    }
  }
`;

export default GlobalStyles;
