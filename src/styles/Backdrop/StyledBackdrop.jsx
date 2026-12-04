import styled from 'styled-components';
import { motion } from 'framer-motion';

// Fine film grain, inlined so it costs no request
const grain = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

export const StyledBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  background-color: ${({ theme }) => theme.ink};
  /* Keeps the fixed layer on its own compositor layer while scrolling */
  transform: translateZ(0);
`;

export const StyledBackdropLayer = styled(motion.div)`
  position: absolute;
  inset: 0;
  will-change: opacity;

  & img {
    position: absolute;
    left: 0;
    /* Overscan so the parallax drift never reveals an edge */
    top: -4%;
    width: 100%;
    height: 108%;
    max-width: none;
    object-fit: cover;
    will-change: transform;
    user-select: none;
  }
`;

// Darkens the photograph for legible text, plus a soft vignette that frames
// the centre column where the content lives.
export const StyledBackdropScrim = styled(motion.div)`
  position: absolute;
  inset: 0;
  background: radial-gradient(
      ellipse 120% 90% at 50% 45%,
      transparent 30%,
      rgba(5, 5, 6, ${({ theme }) => theme.backdrop.vignette}) 100%
    ),
    linear-gradient(
      to bottom,
      rgba(5, 5, 6, 0.85),
      rgba(5, 5, 6, 0.6) 20%,
      rgba(5, 5, 6, 0.6) 80%,
      rgba(5, 5, 6, 0.85)
    );
`;

export const StyledBackdropGrain = styled.div`
  position: absolute;
  inset: 0;
  background-image: ${grain};
  background-size: 160px 160px;
  opacity: 0.07;
  mix-blend-mode: overlay;
`;

// Small "where are we in time" caption, bottom right
export const StyledEraCaption = styled.div`
  position: fixed;
  right: 3.2rem;
  bottom: 3rem;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 1.4rem;
  pointer-events: none;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 1.1rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.onBackdrop.muted};
  text-shadow: 0 0.1rem 1rem rgba(0, 0, 0, 0.6);
  /* Steps aside at the very bottom so the footer has the corner to itself */
  opacity: ${({ $hidden }) => ($hidden ? 0 : 1)};
  transition: opacity 0.6s ${({ theme }) => theme.ease};

  & > span:first-child {
    color: ${({ theme }) => theme.onBackdrop.text};
    & em {
      font-style: normal;
      color: ${({ theme }) => theme.onBackdrop.faint};
    }
  }

  & > i {
    display: block;
    width: 3.2rem;
    height: 0.1rem;
    background-color: ${({ theme }) => theme.accent};
  }

  & > span:last-child {
    display: flex;
    gap: 1rem;
    min-width: 18rem;
    & strong {
      font-weight: 500;
      color: ${({ theme }) => theme.onBackdrop.text};
    }
  }

  @media ${({ theme }) => theme.bp.tabletL} {
    display: none;
  }
`;
