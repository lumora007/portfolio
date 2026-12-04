import styled, { css } from 'styled-components';
import { motion } from 'framer-motion';
import { sectionShell, surfacePanel, surfaceHover } from '../../UI/surface';

export const StyledProjectsSection = styled.section`
  ${sectionShell};
  padding-bottom: 14rem;
  counter-reset: project;

  @media ${({ theme }) => theme.bp.tabletL} {
    padding-bottom: 12rem;
  }
`;

export const StyledProjectsList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 4rem;

  @media ${({ theme }) => theme.bp.mobileL} {
    gap: 2.8rem;
  }
`;

// One project: a single panel with the screenshot on one side and the
// write-up on the other, alternating sides down the list.
export const StyledProjectItem = styled(motion.li)`
  ${surfacePanel};
  ${surfaceHover};
  counter-increment: project;
  display: grid;
  grid-template-columns: 7fr 5fr;
  align-items: stretch;
  overflow: hidden;

  ${({ $alternate }) =>
    $alternate &&
    css`
      grid-template-columns: 5fr 7fr;
    `}

  @media ${({ theme }) => theme.bp.desktopXS} {
    grid-template-columns: 1fr;
  }
`;
