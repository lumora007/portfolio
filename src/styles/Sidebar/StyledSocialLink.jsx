import styled from 'styled-components';

export const StyledSocialLink = styled.li`
  & a {
    display: flex;
    padding: 0.9rem;
    color: ${({ theme }) => theme.onBackdrop.muted};
    transition: color 0.4s ${({ theme }) => theme.ease};

    &:hover {
      color: ${({ theme }) => theme.accent};
    }
  }

  & svg {
    height: 1.8rem;
    width: 1.8rem;
    stroke-width: 1.6;
  }
`;
