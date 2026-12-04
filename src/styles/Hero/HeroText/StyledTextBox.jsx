import styled from 'styled-components';
import { motion } from 'framer-motion';
import { eyebrow, pillButton } from '../../UI/surface';

const StyledTextBox = styled(motion.div)`
  position: relative;
  max-width: 82rem;
  color: ${({ theme }) => theme.onBackdrop.text};
  text-shadow: 0 0.2rem 3rem rgba(0, 0, 0, 0.35);

  & .eyebrow {
    ${eyebrow};
    display: flex;
    align-items: center;
    gap: 1.2rem;
    margin-bottom: 3.2rem;
    color: ${({ theme }) => theme.onBackdrop.muted};

    &::before {
      content: '';
      width: 4rem;
      height: 0.1rem;
      background-color: ${({ theme }) => theme.accent};
    }

    & span {
      font-family: ${({ theme }) => theme.fonts.tertiary};
      letter-spacing: 0.3em;
      color: ${({ theme }) => theme.onBackdrop.text};
    }
  }

  & h1 {
    font-family: ${({ theme, lang }) =>
      lang === 'ja' ? theme.fonts.tertiary : theme.fonts.secondary};
    font-size: clamp(5.2rem, 8.4vw, 12rem);
    font-weight: 200;
    line-height: 0.98;
    letter-spacing: ${({ lang }) => (lang === 'ja' ? '0' : '-0.045em')};

    /* The name, in a heavier cut */
    & span:not(:last-child) {
      font-weight: 500;
    }
    /* The English full stop picks up the accent; the Japanese sentence
       ending is a whole phrase, so it stays in the text colour */
    & span:last-child {
      color: ${({ theme, lang }) => (lang === 'ja' ? 'inherit' : theme.accent)};
    }
  }

  & h2 {
    margin-top: 2.8rem;
    font-family: ${({ theme, lang }) =>
      lang === 'ja' ? theme.fonts.tertiary : theme.fonts.secondary};
    font-size: clamp(2rem, 2.2vw, 2.8rem);
    font-weight: 300;
    letter-spacing: ${({ lang }) => (lang === 'ja' ? '0.02em' : '-0.01em')};
    line-height: 1.3;
    color: ${({ theme }) => theme.onBackdrop.text};
  }

  & > p:not(.eyebrow) {
    margin-top: 2rem;
    max-width: 62rem;
    font-size: 1.6rem;
    line-height: 1.75;
    color: ${({ theme }) => theme.onBackdrop.muted};

    @media ${({ theme }) => theme.bp.mobileL} {
      font-size: 1.5rem;
      display: -webkit-box;
      -webkit-line-clamp: 5;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  }

  & .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1.6rem 3.2rem;
    margin-top: 4.4rem;
  }

  & a.primary {
    ${pillButton};
    border-color: ${({ theme }) => theme.accent};
    background-color: ${({ theme }) => theme.accent};
    color: #fff;
    text-shadow: none;

    &:hover {
      background-color: transparent;
      color: ${({ theme }) => theme.onBackdrop.text};
    }
  }

  & a.secondary {
    display: inline-flex;
    align-items: center;
    gap: 1rem;
    font-size: 1.4rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    text-transform: capitalize;
    color: ${({ theme }) => theme.onBackdrop.text};
    padding: 0.6rem 0;
    border-bottom: 0.1rem solid ${({ theme }) => theme.onBackdrop.line};
    transition: border-color 0.4s ${({ theme }) => theme.ease},
      color 0.4s ${({ theme }) => theme.ease};

    & span {
      transition: transform 0.4s ${({ theme }) => theme.ease};
    }
    &:hover {
      border-color: ${({ theme }) => theme.accent};
      & span {
        transform: translateX(0.4rem);
      }
    }
  }
`;

export default StyledTextBox;
