import styled, { css } from 'styled-components';
import { motion } from 'framer-motion';
import { surfacePanel } from '../../UI/surface';

export const StyledGalleryCard = styled(motion.div)`
  ${surfacePanel};
  display: flex;
  flex-direction: column;
  overflow: hidden;
  height: 100%;
  width: 100%;
  transition: border-color 0.4s ${({ theme }) => theme.ease};

  &:hover {
    border-color: ${({ theme }) => theme.surface.borderHover};
  }

  ${({ isCardOpened, theme }) =>
    isCardOpened &&
    css`
      background-color: ${theme.surface.bgSolid};
      width: min(64rem, 94%);
      height: calc(100% - 10rem);
      overflow-y: auto;
      overflow-x: hidden;
      position: fixed;
      inset: 0;
      margin: auto;
      z-index: 10000002;
      justify-content: flex-start;
      @media ${theme.bp.tabletS} {
        height: calc(100% - 12rem);
      }
    `}
`;
