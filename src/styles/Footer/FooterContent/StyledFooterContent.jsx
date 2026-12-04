import styled from 'styled-components';

export const StyledFooterContent = styled.div`
  width: 100%;
  max-width: 132rem;
  margin: 0 auto;
  padding: 0 10rem 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 4.8rem;

  @media ${({ theme }) => theme.bp.desktopS} {
    padding: 0 8rem 3.2rem;
  }
  @media ${({ theme }) => theme.bp.tabletL} {
    padding: 0 3.2rem 2.8rem;
    gap: 4rem;
  }
  @media ${({ theme }) => theme.bp.mobileL} {
    padding: 0 2rem 2.4rem;
  }
`;
