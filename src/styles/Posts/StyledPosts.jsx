import styled from 'styled-components';
import { motion } from 'framer-motion';
import { chip, eyebrow, pillButton, sectionShell, surfacePanel } from '../UI/surface';

export const StyledPostsSection = styled.section`
  ${sectionShell};
`;

/* three posts per row, dropping to two then one as the viewport narrows */
export const StyledPostsList = styled(motion.ul)`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2.4rem;

  @media ${({ theme }) => theme.bp.desktopS} {
    grid-template-columns: repeat(2, 1fr);
  }
  @media ${({ theme }) => theme.bp.tabletL} {
    grid-template-columns: 1fr;
  }
`;

export const StyledPostCard = styled(motion.li)`
  ${surfacePanel};
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  height: 100%;
  overflow: hidden;
  padding: 2.6rem 2.8rem 2.8rem;
  transition: border-color 0.4s ${({ theme }) => theme.ease};

  &:hover {
    border-color: ${({ theme }) => theme.surface.borderHover};
  }

  & h3 {
    margin: 0;
    font-weight: 400;
    font-size: 2.1rem;
    letter-spacing: -0.015em;
    line-height: 1.3;
    color: ${({ theme }) => theme.surface.text};

    @media ${({ theme }) => theme.bp.mobileL} {
      font-size: 1.9rem;
    }
  }

  & p {
    font-size: 1.5rem;
    line-height: 1.7;
    color: ${({ theme }) => theme.surface.muted};
    /* keeps cards in a row about the same height whatever the excerpt length */
    display: -webkit-box;
    -webkit-line-clamp: 5;
    -webkit-box-orient: vertical;
    overflow: hidden;

    @media ${({ theme }) => theme.bp.mobileL} {
      font-size: 1.4rem;
    }
  }
`;

/* Empty slot for a post that has not been written yet: same shell as a real
   card so the row keeps its rhythm, but with neutral blocks instead of text. */
export const StyledPostSkeleton = styled(motion.li)`
  ${surfacePanel};
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  height: 100%;
  overflow: hidden;
  padding: 2.6rem 2.8rem 2.8rem;
  opacity: 0.6;
`;

/* currentColor tints the blocks from the card's own text colour, so a single
   definition reads correctly against both the light and dark themes */
export const StyledSkeletonBlock = styled.div`
  background-color: currentColor;
  opacity: 0.1;
  border-radius: 0.4rem;
  width: ${props => props.$width ?? '100%'};
  height: ${props => props.$height ?? '1.4rem'};
  flex-shrink: 0;
`;

export const StyledSkeletonImage = styled(StyledSkeletonBlock)`
  margin: -2.6rem -2.8rem 0.8rem -2.8rem;
  width: auto;
  height: auto;
  aspect-ratio: 1024 / 558;
  border-radius: 0;
`;

export const StyledSkeletonTags = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: auto;
  padding-top: 0.8rem;
`;

export const StyledPostsButton = styled(motion.button)`
  ${pillButton};
  justify-self: center;
`;

/* negative margins let the image bleed to the card edges through its padding */
export const StyledPostImage = styled.div`
  margin: -2.6rem -2.8rem 0.8rem -2.8rem;
  overflow: hidden;
  border-bottom: 0.1rem solid ${({ theme }) => theme.surface.border};

  /* a shared ratio keeps every card's text starting at the same height,
     whatever the source image happens to be */
  & img {
    width: 100%;
    height: auto;
    aspect-ratio: 1024 / 558;
    object-fit: cover;
    object-position: top;
    transition: transform 1.2s ${({ theme }) => theme.ease};
  }

  li:hover > & img {
    transform: scale(1.04);
  }
`;

export const StyledPostMeta = styled.div`
  ${eyebrow};
  display: flex;
  align-items: center;
  gap: 0.8rem;
  color: ${({ theme }) => theme.surface.muted};

  & time {
    color: ${({ theme }) => theme.accent};
  }
  & span[aria-hidden='true'] {
    opacity: 0.6;
  }
`;

export const StyledPostTags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: auto;
  padding-top: 0.8rem;

  & li {
    ${chip};
  }
`;

export const StyledPostLink = styled.a`
  && {
    display: inline-flex;
    align-items: center;
  }
  align-self: flex-start;
  gap: 0.8rem;
  font-size: 1.4rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  text-transform: capitalize;
  color: ${({ theme }) => theme.surface.text};
  padding-bottom: 0.4rem;
  border-bottom: 0.1rem solid ${({ theme }) => theme.accent};

  &::after {
    content: '\\2192';
    transition: transform 0.4s ${({ theme }) => theme.ease};
  }
  &:hover::after {
    transform: translateX(0.4rem);
  }
`;
