import styled, { css } from 'styled-components';

export const StyledProjectImageContainer = styled.div`
  height: 100%;

  & picture {
    display: block;
    height: 100%;
    min-height: 34rem;

    @media ${({ theme }) => theme.bp.desktopXS} {
      min-height: 0;
      aspect-ratio: 16 / 10;
    }
  }

  & img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    transition: transform 1.4s ${({ theme }) => theme.ease},
      filter 1.4s ${({ theme }) => theme.ease};
    filter: saturate(0.9);
  }
`;

export const StyledProjectImage = styled.div`
  position: relative;
  overflow: hidden;
  border-right: 0.1rem solid ${({ theme }) => theme.surface.border};

  li:hover & img {
    transform: scale(1.03);
    filter: saturate(1);
  }

  ${({ $alternate }) =>
    $alternate &&
    css`
      order: 2;
      border-right: none;
      border-left: 0.1rem solid ${({ theme }) => theme.surface.border};
    `}

  @media ${({ theme }) => theme.bp.desktopXS} {
    order: 0;
    border: none;
    border-bottom: 0.1rem solid ${({ theme }) => theme.surface.border};
  }
`;
