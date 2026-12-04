import styled from 'styled-components';
import { motion } from 'framer-motion';

// Holds the mobile menu button and its full-screen overlay. On wide screens
// the inline links in the header bar take over.
export const StyledNavigationContainer = styled(motion.nav)`
  display: none;

  @media ${({ theme }) => theme.bp.desktopXS} {
    display: block;
  }
`;
