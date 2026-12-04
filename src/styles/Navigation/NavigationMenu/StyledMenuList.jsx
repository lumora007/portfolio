import styled from 'styled-components';
import { motion } from 'framer-motion';

export const StyledMenuList = styled(motion.ul)`
  position: fixed;
  top: 12rem;
  left: 3.2rem;
  right: 3.2rem;
  z-index: 1002;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;
