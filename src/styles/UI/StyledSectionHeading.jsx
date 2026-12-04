import styled from 'styled-components';
import { eyebrow } from './surface';

// Editorial section heading: a running number, the title, then a hairline.
// The number comes from a CSS counter, so sections stay numbered in order
// without each one having to know its position.
export const StyledSectionHeading = styled.div`
  grid-column: 1 / -1;
  justify-self: stretch;
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  counter-increment: section;
  text-shadow: 0 0.2rem 2.4rem rgba(0, 0, 0, 0.45);

  &::before {
    ${eyebrow};
    content: counter(section, decimal-leading-zero);
    color: ${({ theme }) => theme.accent};
  }

  &::after {
    content: '';
    display: block;
    height: 0.1rem;
    margin-top: 1rem;
    background: linear-gradient(
      to right,
      ${({ theme }) => theme.onBackdrop.line},
      transparent
    );
  }

  & h2 {
    color: ${({ theme }) => theme.onBackdrop.text};
    font-family: ${({ theme, lang }) =>
      lang === 'ja' ? theme.fonts.tertiary : theme.fonts.secondary};
    font-weight: 300;
    font-size: clamp(4rem, 6vw, 7.2rem);
    letter-spacing: ${({ lang }) => (lang === 'ja' ? '0.04em' : '-0.035em')};
    line-height: 1;
    text-transform: capitalize;
    /* Anchor jumps should clear the fixed header */
    scroll-margin-top: 12rem;
  }
`;
