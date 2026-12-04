import styled, { css } from 'styled-components';
import { motion } from 'framer-motion';

export const StyledHeaderBar = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: 8rem;
  padding: 0 4rem;
  display: flex;
  align-items: center;
  gap: 4rem;
  color: ${({ theme }) => theme.onBackdrop.text};
  border-bottom: 0.1rem solid transparent;
  transition: background-color 0.5s ${({ theme }) => theme.ease},
    border-color 0.5s ${({ theme }) => theme.ease},
    height 0.5s ${({ theme }) => theme.ease};

  ${({ $scrolled, theme }) =>
    $scrolled &&
    css`
      height: 6.8rem;
      background-color: rgba(10, 10, 11, 0.55);
      border-bottom-color: ${theme.onBackdrop.line};
      backdrop-filter: blur(1.6rem) saturate(1.2);
      -webkit-backdrop-filter: blur(1.6rem) saturate(1.2);
    `}

  @media ${({ theme }) => theme.bp.desktopXS} {
    /* fixed height keeps the bar centred on the separate menu button */
    height: 8rem;
    padding: 0 2.4rem;
    /* leave room for the menu button, which lives outside the bar */
    padding-right: 9rem;
  }
`;

export const StyledWordmark = styled.a`
  && {
    display: inline-flex;
    align-items: center;
  }
  white-space: nowrap;
  min-width: 0;
  gap: 1.2rem;
  flex-shrink: 0;
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-size: 1.4rem;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;

  & i {
    width: 0.9rem;
    height: 0.9rem;
    border-radius: 50%;
    background-color: ${({ theme }) => theme.accent};
    box-shadow: 0 0 1.6rem ${({ theme }) => theme.accent};
  }

  & em {
    font-style: normal;
    font-family: ${({ theme }) => theme.fonts.tertiary};
    font-weight: 300;
    letter-spacing: 0.2em;
    color: ${({ theme }) => theme.onBackdrop.faint};
  }

  &:hover {
    color: ${({ theme }) => theme.onBackdrop.text};
  }

  @media ${({ theme }) => theme.bp.mobileL} {
    & em {
      display: none;
    }
  }
`;

export const StyledInlineNav = styled.nav`
  margin-left: auto;

  & ul {
    display: flex;
    gap: 3.2rem;
  }

  & a {
    font-family: ${({ theme }) => theme.fonts.primary};
    font-size: 1.35rem;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: capitalize;
    color: ${({ theme }) => theme.onBackdrop.muted};
    padding: 0.6rem 0;

    &:lang(ja) {
      font-family: ${({ theme }) => theme.fonts.tertiary};
    }

    /* Hairline that draws in from the left */
    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 0.1rem;
      background-color: ${({ theme }) => theme.accent};
      transform: scaleX(0);
      transform-origin: right center;
      transition: transform 0.5s ${({ theme }) => theme.ease};
    }

    &:hover {
      color: ${({ theme }) => theme.onBackdrop.text};
      &::after {
        transform: scaleX(1);
        transform-origin: left center;
      }
    }
  }

  @media ${({ theme }) => theme.bp.desktopS} {
    & ul {
      gap: 2.2rem;
    }
  }

  @media ${({ theme }) => theme.bp.desktopXS} {
    display: none;
  }
`;

export const StyledHeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-left: 1.6rem;

  @media ${({ theme }) => theme.bp.desktopXS} {
    margin-left: auto;
  }
`;

export const StyledIconButton = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  height: 3.8rem;
  min-width: 3.8rem;
  padding: 0 ${({ $text }) => ($text ? '1.4rem' : '0')};
  border-radius: 10rem;
  border: 0.1rem solid ${({ theme }) => theme.onBackdrop.line};
  color: ${({ theme }) => theme.onBackdrop.muted};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 1.1rem;
  font-weight: 400;
  letter-spacing: 0.1em;
  text-transform: none;
  white-space: nowrap;
  flex-shrink: 0;
  transition: border-color 0.4s ${({ theme }) => theme.ease},
    color 0.4s ${({ theme }) => theme.ease};

  & span {
    opacity: 0.55;
    transition: opacity 0.3s;
  }
  & span.on {
    opacity: 1;
    color: ${({ theme }) => theme.onBackdrop.text};
  }
  & span:lang(ja) {
    font-family: ${({ theme }) => theme.fonts.tertiary};
    letter-spacing: 0.04em;
  }

  & svg {
    width: 1.6rem;
    height: 1.6rem;
    stroke-width: 1.6;
  }

  &:hover {
    color: ${({ theme }) => theme.onBackdrop.text};
    border-color: ${({ theme }) => theme.onBackdrop.muted};
  }
`;
