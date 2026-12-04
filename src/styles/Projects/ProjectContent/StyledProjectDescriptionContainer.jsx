import styled from 'styled-components';

export const StyledProjectDescriptionContainer = styled.div`
  & p {
    font-size: 1.55rem;
    line-height: 1.75;
    color: ${({ theme }) => theme.surface.muted};

    @media ${({ theme }) => theme.bp.mobileL} {
      font-size: 1.45rem;
    }
  }
`;
