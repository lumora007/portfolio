import styled from 'styled-components';

export const StyledOpenContainer = styled.div`
  order: 3;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 3.6rem 4rem 4rem;
  color: ${({ theme }) => theme.surface.text};

  @media ${({ theme }) => theme.bp.mobileL} {
    padding: 2.8rem 2.4rem 3rem;
  }
`;
