import styled from 'styled-components';
import { motion } from 'framer-motion';
import { pillButton } from './surface';

export const StyledProjectButton = styled(motion.button)`
  ${pillButton};
  justify-self: center;
  position: absolute;
  bottom: 2.5rem;
  left: 50%;
  translate: -50% 0;
`;
