import styled from 'styled-components';
import { motion } from 'framer-motion';

export const StyledOpenCardBackground = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 10000001;
  background: rgba(6, 6, 7, 0.72);
  backdrop-filter: blur(0.8rem);
  -webkit-backdrop-filter: blur(0.8rem);
  cursor: pointer;
`;
