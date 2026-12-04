import styled from 'styled-components';
import { motion } from 'framer-motion';

// Outermost container
export const StyledPictureContainer = styled(motion.div)`
  width: 100%;
  display: flex;
  justify-content: center;
`;

// Wrapper for both pictures
export const StyledPictureCollage = styled.div`
  position: relative;
  width: 100%;
  max-width: 48rem;
  padding: 0 6rem 6rem 0;

  & img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media ${({ theme }) => theme.bp.mobileL} {
    padding: 0 4rem 4rem 0;
  }
`;

// Landscape / larger picture
export const StyledLandscapeContainer = styled.div`
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 0.1rem solid ${({ theme }) => theme.onBackdrop.line};
  box-shadow: 0 3rem 8rem -3rem rgba(0, 0, 0, 0.8);

  & picture {
    height: 100%;
  }
  & img {
    filter: saturate(0.85) contrast(1.05);
    transition: transform 1.6s ${({ theme }) => theme.ease};
  }
  &:hover img {
    transform: scale(1.04);
  }
`;

// Portrait / smaller picture, overlapping the corner
export const StyledPortraitContainer = styled.div`
  position: absolute;
  right: 0;
  bottom: 0;
  width: 44%;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 50%;
  border: 0.5rem solid ${({ theme }) => theme.ink};
  outline: 0.1rem solid ${({ theme }) => theme.onBackdrop.line};
  box-shadow: 0 2rem 5rem -1.6rem rgba(0, 0, 0, 0.85);

  & picture {
    height: 100%;
  }
`;
