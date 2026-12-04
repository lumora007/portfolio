import styled from 'styled-components';

// The shared NavMenu, flattened into a quiet row of links
export const StyledFooterNavContainer = styled.nav`
  & ul {
    position: static;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 1.2rem 2.4rem;
  }

  & li a {
    font-family: ${({ theme }) => theme.fonts.primary};
    font-size: 1.35rem;
    font-weight: 400;
    letter-spacing: 0.02em;
    color: ${({ theme }) => theme.onBackdrop.muted};
    gap: 0.8rem;

    &:lang(ja) {
      font-family: ${({ theme }) => theme.fonts.tertiary};
    }

    & span {
      font-size: 1rem;
    }

    &:hover {
      color: ${({ theme }) => theme.onBackdrop.text};
    }
  }
`;
