import styled from 'styled-components';

export const StyledOpenTitleContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;

  & h3 {
    font-size: 2.8rem;
    font-weight: 400;
    letter-spacing: -0.025em;
    line-height: 1.1;
  }

  & ul {
    display: flex;
    gap: 1rem;
  }

  & a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 4.2rem;
    height: 4.2rem;
    border-radius: 50%;
    border: 0.1rem solid ${({ theme }) => theme.surface.border};
    transition: background-color 0.4s, border-color 0.4s, color 0.4s;

    &:hover {
      color: #fff;
      background-color: ${({ theme }) => theme.accent};
      border-color: ${({ theme }) => theme.accent};
    }
  }

  & svg {
    width: 1.8rem;
    height: 1.8rem;
    stroke-width: 1.6;
  }
`;
