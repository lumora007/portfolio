import styled from 'styled-components';
import { motion } from 'framer-motion';
import { sectionShell, surfacePanel } from '../UI/surface';

export const StyledRecommendationsSection = styled.section`
  ${sectionShell};
  padding-bottom: 8rem;
`;

export const StyledRecommendationsList = styled(motion.ul)`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2.4rem;

  @media ${props => props.theme.bp.tabletL} {
    grid-template-columns: 1fr;
  }
`;

export const StyledRecommendationCard = styled(motion.li)`
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  height: 100%;
  padding: 3.6rem 3.6rem 3.2rem;
  ${surfacePanel};
  transition: border-color 0.4s ${({ theme }) => theme.ease};

  &:hover {
    border-color: ${({ theme }) => theme.surface.borderHover};
  }

  @media ${props => props.theme.bp.mobileL} {
    padding: 2.8rem 2.4rem 2.4rem;
  }
`;

/* Company badge: logo image when provided, otherwise a text chip.
   Doubled selector to outrank the global a:link inline-block rule */
export const StyledCompanyBadge = styled(motion.a)`
  && {
    display: inline-flex;
    align-items: center;
  }
  align-self: flex-start;
  gap: 0.8rem;
  padding: 0.6rem 1.2rem;
  border-radius: 10rem;
  border: 0.1rem solid ${({ theme }) => theme.surface.border};
  /* Logos are fixed-colour artwork, so the plate behind them stays constant
     across light and dark themes; text-only badges follow the theme. */
  background-color: ${props =>
    props.$logoBg ? props.$logoBg : props.theme.surface.chipBg};
  color: ${props => props.theme.surface.chipText};
  font-family: ${props => props.theme.fonts.mono};
  font-size: 1.15rem;
  font-weight: 400;
  letter-spacing: 0.08em;

  & img {
    height: 2.2rem;
    width: auto;
    max-width: 16rem;
    object-fit: contain;
  }

  & svg {
    width: 1.2rem;
    height: 1.2rem;
    stroke: currentColor;
    opacity: 0.7;
  }
`;

export const StyledRecommendationQuote = styled.blockquote`
  position: relative;
  margin: 0;
  padding-top: 1.6rem;

  & p {
    position: relative;
    font-family: ${props =>
      props.lang === 'ja' ? props.theme.fonts.tertiary : props.theme.fonts.secondary};
    font-size: 1.8rem;
    font-weight: 300;
    line-height: 1.65;
    letter-spacing: -0.005em;
    color: ${props => props.theme.surface.text};

    @media ${props => props.theme.bp.mobileL} {
      font-size: 1.4rem;
    }
  }
`;

export const StyledQuoteMark = styled(motion.span)`
  position: absolute;
  top: -1.4rem;
  left: -0.4rem;
  transform-origin: left center;
  font-family: ${props => props.theme.fonts.secondary};
  font-size: 6.4rem;
  font-weight: 200;
  line-height: 1;
  color: ${props => props.theme.accent};
`;

export const StyledRecommendationAuthor = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 1.4rem;
  margin-top: auto;
  padding-top: 2.4rem;
  border-top: 0.1rem solid ${props => props.theme.surface.border};
`;

export const StyledRecommendationAvatar = styled(motion.div)`
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 5.2rem;
  height: 5.2rem;
  border-radius: 50%;
  overflow: hidden;
  background-color: ${props => props.theme.surface.chipBg};
  color: ${props => props.theme.surface.text};
  border: 0.1rem solid ${props => props.theme.surface.border};
  font-family: ${props => props.theme.fonts.mono};
  font-size: 1.4rem;
  font-weight: 400;
  letter-spacing: 0.05rem;

  & img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const StyledRecommendationCredentials = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & h4 {
    font-size: 1.7rem;
    font-weight: 500;
    color: ${props => props.theme.surface.text};
  }

  & span {
    font-size: 1.3rem;
    font-weight: 400;
    color: ${props => props.theme.surface.muted};

    @media ${props => props.theme.bp.mobileL} {
      font-size: 1.2rem;
    }
  }
`;

/* Icon-only link to the recommender's profile; the label is screen-reader only */
export const StyledProfileLink = styled(motion.a)`
  && {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  flex-shrink: 0;
  margin-left: auto;
  width: 3.6rem;
  height: 3.6rem;
  border-radius: 50%;
  background-color: transparent;
  color: ${props => props.theme.surface.text};
  border: 0.1rem solid ${props => props.theme.surface.border};
  transition: background-color 0.4s, border-color 0.4s, color 0.4s;

  &:hover {
    color: #fff;
    background-color: ${props => props.theme.accent};
    border-color: ${props => props.theme.accent};
  }

  & svg {
    width: 1.6rem;
    height: 1.6rem;
    stroke: currentColor;
  }
`;
