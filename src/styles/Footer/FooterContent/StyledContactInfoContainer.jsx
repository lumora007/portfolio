import styled, { css } from 'styled-components';
import { eyebrow } from '../../UI/surface';

export const StyledContactInfoContainer = styled.div`
  text-shadow: 0 0.2rem 3rem rgba(0, 0, 0, 0.5);
`;

// Oversized e-mail link: the closing call to action
export const StyledContactHeadline = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;

  & span {
    ${eyebrow};
    display: flex;
    align-items: center;
    gap: 1.2rem;
    color: ${({ theme }) => theme.onBackdrop.muted};

    &::before {
      content: '';
      width: 4rem;
      height: 0.1rem;
      background-color: ${({ theme }) => theme.accent};
    }
  }

  & a {
    display: inline-flex;
    align-items: baseline;
    gap: 1.6rem;
    align-self: flex-start;
    max-width: 100%;
    font-family: ${({ theme }) => theme.fonts.secondary};
    font-size: clamp(3.2rem, 6.4vw, 9.6rem);
    font-weight: 200;
    letter-spacing: -0.045em;
    line-height: 1;
    overflow-wrap: anywhere;

    & i {
      font-style: normal;
      font-size: 0.5em;
      color: ${({ theme }) => theme.accent};
      transition: transform 0.5s ${({ theme }) => theme.ease};
    }

    &:hover {
      color: ${({ theme }) => theme.onBackdrop.text};
      & i {
        transform: translate(0.4rem, -0.4rem);
      }
    }
  }
`;

export const StyledFooterBase = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 3.2rem 6.4rem;
  padding-top: 3.2rem;
  border-top: 0.1rem solid ${({ theme }) => theme.onBackdrop.line};

  ${({ $small, theme }) =>
    $small &&
    css`
      padding-top: 2.4rem;
      align-items: center;
      & p {
        ${eyebrow};
        font-size: 1.05rem;
        color: ${theme.onBackdrop.faint};
      }
      & p span {
        font-family: ${theme.fonts.tertiary};
        letter-spacing: 0.1em;
      }
    `}
`;

export const StyledContactInfo = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 2.4rem 6.4rem;

  & li {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    font-size: 1.5rem;
    color: ${({ theme }) => theme.onBackdrop.text};
  }

  & li span {
    ${eyebrow};
    font-size: 1.05rem;
    color: ${({ theme }) => theme.onBackdrop.faint};
  }

  & li a {
    color: inherit;
    border-bottom: 0.1rem solid ${({ theme }) => theme.onBackdrop.line};
    padding-bottom: 0.2rem;
    transition: border-color 0.4s, color 0.4s;
    &:hover {
      color: ${({ theme }) => theme.onBackdrop.text};
      border-color: ${({ theme }) => theme.accent};
    }
  }
`;
