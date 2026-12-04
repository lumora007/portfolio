import styled from 'styled-components';
import { motion } from 'framer-motion';

export const StyledMenuItem = styled(motion.li)`
  width: fit-content;

  & a {
    display: inline-flex;
    align-items: baseline;
    gap: 1.6rem;
    padding: 0.4rem 0;
    font-family: ${({ theme, lang }) =>
      lang === 'ja' ? theme.fonts.tertiary : theme.fonts.secondary};
    font-size: clamp(3.2rem, 8vw, 4.8rem);
    font-weight: 300;
    letter-spacing: ${({ lang }) => (lang === 'ja' ? '0.04em' : '-0.03em')};
    line-height: 1.15;
    text-transform: capitalize;
    color: ${({ theme }) => theme.onBackdrop.text};

    & span {
      font-family: ${({ theme }) => theme.fonts.mono};
      font-size: 1.1rem;
      letter-spacing: 0.16em;
      color: ${({ theme }) => theme.accent};
    }

    &:hover {
      color: ${({ theme }) => theme.accent};
    }
  }
`;
