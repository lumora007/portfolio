import styled from 'styled-components';
import { motion } from 'framer-motion';

export const StyledMenuButton = styled.button`
  position: fixed;
  top: 1.6rem;
  right: 2.4rem;
  z-index: 1003;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 4.8rem;
  height: 4.8rem;
  border-radius: 50%;
  border: 0.1rem solid ${({ theme }) => theme.onBackdrop.line};
  background-color: rgba(10, 10, 11, 0.35);
  backdrop-filter: blur(1rem);
  -webkit-backdrop-filter: blur(1rem);
  transition: border-color 0.4s ${({ theme }) => theme.ease};

  &:hover {
    border-color: ${({ theme }) => theme.accent};
  }

  & svg {
    width: 1.8rem;
    height: 1.8rem;
    margin: 0.2rem 0 0 0.1rem;
  }
`;

// For hamburger menu bars (SVG path)
export const StyledPath = styled(motion.path)`
  fill: transparent;
  stroke-width: 1.6;
  stroke: ${({ theme }) => theme.onBackdrop.text};
  stroke-linecap: round;
`;
