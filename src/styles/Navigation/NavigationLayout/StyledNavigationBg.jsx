import styled from 'styled-components';
import { motion } from 'framer-motion';

export const StyledNavigationBg = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 1001;
  background-color: rgba(10, 10, 11, 0.9);
  backdrop-filter: blur(2rem);
  -webkit-backdrop-filter: blur(2rem);
`;
