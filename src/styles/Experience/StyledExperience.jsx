import styled from 'styled-components';
import { motion } from 'framer-motion';
import { chip, eyebrow, sectionShell, surfacePanel } from '../UI/surface';

export const StyledExperienceSection = styled.section`
  ${sectionShell};
`;

export const StyledExperienceList = styled.ul`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  padding-left: 4.8rem;

  /* vertical timeline rail */
  &::before {
    content: '';
    position: absolute;
    top: 0.4rem;
    bottom: 0.4rem;
    left: 0.5rem;
    width: 0.1rem;
    background: linear-gradient(
      to bottom,
      ${({ theme }) => theme.accent},
      ${({ theme }) => theme.onBackdrop.line} 30%,
      transparent
    );
  }

  @media ${({ theme }) => theme.bp.mobileL} {
    padding-left: 3.2rem;
  }
`;

export const StyledExperienceItem = styled(motion.li)`
  ${surfacePanel};
  position: relative;
  padding: 3.6rem 4rem;
  transition: border-color 0.4s ${({ theme }) => theme.ease};

  &:hover {
    border-color: ${({ theme }) => theme.surface.borderHover};
  }

  /* timeline node */
  &::before {
    content: '';
    position: absolute;
    left: -4.8rem;
    top: 4rem;
    width: 1.1rem;
    height: 1.1rem;
    border-radius: 50%;
    background-color: ${({ theme }) => theme.ink};
    border: 0.1rem solid ${({ theme }) => theme.accent};
    box-shadow: 0 0 0 0.4rem rgba(229, 72, 61, 0.15);

    @media ${({ theme }) => theme.bp.mobileL} {
      left: -3.2rem;
    }
  }

  & h3 {
    margin: 1.2rem 0 1.6rem 0;
    font-size: clamp(2.2rem, 2.2vw, 2.8rem);
    font-weight: 400;
    letter-spacing: -0.02em;
    color: ${({ theme }) => theme.surface.text};
  }

  @media ${({ theme }) => theme.bp.mobileL} {
    padding: 2.8rem 2.4rem;
  }
`;

export const StyledExperiencePeriod = styled.span`
  ${eyebrow};
  display: inline-block;
  color: ${({ theme }) => theme.accent};
`;

export const StyledExperienceDescription = styled.div`
  & p {
    font-size: 1.55rem;
    line-height: 1.75;
    color: ${({ theme }) => theme.surface.muted};

    @media ${({ theme }) => theme.bp.mobileL} {
      font-size: 1.45rem;
    }
  }
`;

export const StyledExperienceTech = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 2.4rem;

  & li {
    ${chip};
  }
`;
