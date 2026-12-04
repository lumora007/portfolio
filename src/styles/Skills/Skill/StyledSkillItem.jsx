import styled from 'styled-components';
import { motion } from 'framer-motion';

export const StyledSkillItem = styled(motion.li)`
  padding: 1.1rem 2rem;
  border-radius: 10rem;
  border: 0.1rem solid ${({ theme }) => theme.surface.border};
  background-color: ${({ theme }) => theme.surface.chipBg};
  color: ${({ theme }) => theme.surface.text};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 1.5rem;
  font-weight: 400;
  letter-spacing: 0.01em;
  line-height: 1.3;
  transition: border-color 0.4s ${({ theme }) => theme.ease},
    color 0.4s ${({ theme }) => theme.ease};

  &:hover {
    border-color: ${({ theme }) => theme.accent};
    color: ${({ theme }) => theme.accent};
  }

  @media ${({ theme }) => theme.bp.mobileL} {
    font-size: 1.3rem;
    padding: 0.9rem 1.6rem;
  }
`;
