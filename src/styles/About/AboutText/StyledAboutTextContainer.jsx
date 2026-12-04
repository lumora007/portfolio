import styled from 'styled-components';
import { motion } from 'framer-motion';
import { surfacePanel } from '../../UI/surface';

// About text
export const StyledAboutTextContainer = styled(motion.div)`
  ${surfacePanel};
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 4.8rem 5.2rem;

  & p {
    font-size: 1.65rem;
    line-height: 1.8;
    color: ${({ theme }) => theme.surface.muted};
  }

  /* The opening paragraph leads, a touch larger and full strength */
  & p:first-child {
    font-size: 1.9rem;
    line-height: 1.65;
    color: ${({ theme }) => theme.surface.text};
  }

  @media ${({ theme }) => theme.bp.tabletL} {
    padding: 3.6rem 3.2rem;
  }
  @media ${({ theme }) => theme.bp.mobileL} {
    padding: 2.8rem 2.4rem;
    & p {
      font-size: 1.5rem;
    }
    & p:first-child {
      font-size: 1.7rem;
    }
  }
`;
