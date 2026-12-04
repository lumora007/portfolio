import styled, { css } from 'styled-components';

export const StyledCardHeader = styled.header`
  order: 2;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  padding: 2.4rem 2.6rem 2.6rem;

  & h4 {
    font-size: 2rem;
    font-weight: 400;
    letter-spacing: -0.015em;
    color: ${({ theme }) => theme.surface.text};
  }

  & button {
    display: inline-flex;
    align-items: center;
    align-self: flex-start;
    gap: 0.8rem;
    padding: 0;
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 1.15rem;
    font-weight: 400;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.surface.muted};

    & svg {
      height: 1.2rem;
      width: 1.2rem;
    }
    &:hover {
      color: ${({ theme }) => theme.accent};
    }
  }

  ${({ isCardOpened }) =>
    isCardOpened &&
    css`
      display: none;
    `}
`;
