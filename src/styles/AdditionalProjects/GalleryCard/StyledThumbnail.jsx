import styled, { css } from 'styled-components';

export const StyledThumbnail = styled.div`
  order: 1;
  overflow: hidden;
  border-bottom: 0.1rem solid ${({ theme }) => theme.surface.border};

  & picture {
    display: block;
    aspect-ratio: 16 / 10;

    ${({ isCardOpened }) =>
      isCardOpened &&
      css`
        aspect-ratio: 16 / 9;
      `}
  }

  & img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    transition: transform 1.2s ${({ theme }) => theme.ease};
  }

  div:hover > & img {
    transform: scale(1.04);
  }
`;
