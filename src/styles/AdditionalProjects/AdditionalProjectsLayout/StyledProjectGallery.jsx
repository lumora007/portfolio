import styled from 'styled-components';
import { motion } from 'framer-motion';

export const StyledProjectGallery = styled(motion.section)`
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.4rem;
  width: 100%;
  max-width: 132rem;
  margin: 0 auto;
  padding: 0 10rem 14rem;

  @media ${({ theme }) => theme.bp.desktopS} {
    grid-template-columns: repeat(2, 1fr);
    padding: 0 8rem 14rem;
  }
  @media ${({ theme }) => theme.bp.tabletL} {
    padding: 0 3.2rem 12rem;
  }
  @media ${({ theme }) => theme.bp.tabletS} {
    grid-template-columns: 1fr;
  }
  @media ${({ theme }) => theme.bp.mobileL} {
    padding: 0 2rem 12rem;
  }
`;
