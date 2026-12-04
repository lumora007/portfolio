import styled from 'styled-components';
import { motion } from 'framer-motion';

// Social rail, bottom left: icons stacked over a hairline that runs to the
// bottom edge of the screen.
export const StyledSidebarContainer = styled(motion.div)`
  position: fixed;
  left: 3.2rem;
  bottom: 0;
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;

  &::after {
    content: '';
    display: block;
    width: 0.1rem;
    height: 9rem;
    background-color: ${({ theme, atBottom }) =>
      atBottom ? theme.accent : theme.onBackdrop.line};
    transition: background-color 0.6s ${({ theme }) => theme.ease};
  }

  /* !important: framer-motion writes an inline display on this element */
  @media ${({ theme }) => theme.bp.desktopXS} {
    display: none !important;
  }
`;
