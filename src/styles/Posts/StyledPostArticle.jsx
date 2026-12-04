import styled from 'styled-components';
import { chip, eyebrow, surfacePanel } from '../UI/surface';

export const StyledArticleSection = styled.article`
  ${surfacePanel};
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  width: calc(100% - 6.4rem);
  max-width: 82rem;
  margin: 14rem auto 4rem;
  padding: 6.4rem 7.2rem 7.2rem;
  background-color: ${({ theme }) => theme.surface.bgSolid};

  @media ${props => props.theme.bp.tabletL} {
    padding: 4.8rem 4rem 5.6rem;
  }
  @media ${props => props.theme.bp.mobileL} {
    width: calc(100% - 2.4rem);
    margin-top: 10rem;
    padding: 3.6rem 2.4rem 4.8rem;
  }

  & h1 {
    font-family: ${props =>
      props.lang === 'ja' ? props.theme.fonts.tertiary : props.theme.fonts.secondary};
    font-size: clamp(3.4rem, 5vw, 5.2rem);
    line-height: 1.1;
    font-weight: 300;
    letter-spacing: ${props => (props.lang === 'ja' ? '0.02em' : '-0.035em')};
    color: ${props => props.theme.surface.text};
  }
`;

export const StyledBackLink = styled.a`
  /* Doubled selector to outrank the global a:link inline-block rule */
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 0.8rem;
  ${eyebrow};
  color: ${props => props.theme.surface.muted};
  padding-bottom: 0.4rem;
  border-bottom: 0.1rem solid ${props => props.theme.accent};

  &:hover {
    color: ${props => props.theme.accent};
  }

  &::before {
    content: '\\2190';
    font-size: 1.6rem;
    line-height: 1;
  }
`;

export const StyledArticleMeta = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.8rem;
  ${eyebrow};
  color: ${props => props.theme.surface.muted};

  & time {
    color: ${props => props.theme.accent};
  }
  & span[aria-hidden='true'] {
    opacity: 0.6;
  }
`;

export const StyledArticleTags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;

  & li {
    ${chip};
  }
`;

export const StyledArticleFigure = styled.figure`
  margin: 1rem 0;

  & img {
    width: 100%;
    height: auto;
    border-radius: ${props => props.theme.radius.sm};
    border: 0.1rem solid ${props => props.theme.surface.border};
  }
`;

export const StyledArticleBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;

  color: ${props => props.theme.surface.text};

  & p {
    font-size: 1.75rem;
    font-weight: 400;
    line-height: 1.85;

    @media ${props => props.theme.bp.mobileL} {
      font-size: 1.6rem;
    }
  }
`;

export const StyledArticleLead = styled.p`
  font-family: ${props => props.theme.fonts.secondary};
  font-size: 2.2rem !important;
  font-weight: 300 !important;
  line-height: 1.6 !important;
  letter-spacing: -0.01em;
`;

export const StyledArticleList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 2rem 2.4rem;
  border-radius: ${props => props.theme.radius.sm};
  background-color: ${props => props.theme.surface.chipBg};
  border-left: 0.2rem solid ${props => props.theme.accent};

  & li {
    font-size: 1.6rem;
    font-weight: 500;
  }
`;

export const StyledArticleDialogue = styled.p`
  padding-left: 1.8rem;
  border-left: 0.2rem solid ${props => props.theme.accent};
  font-style: ${props => (props.lang === 'ja' ? 'normal' : 'italic')};

  & strong {
    font-style: normal;
    color: ${props => props.theme.accent};
  }
`;

export const StyledArticleAside = styled.p`
  align-self: center;
  text-align: center;
  font-family: ${props =>
    props.lang === 'ja' ? props.theme.fonts.tertiary : props.theme.fonts.secondary};
  font-size: 2.8rem !important;
  font-weight: 300 !important;
  letter-spacing: -0.02em;
`;

export const StyledArticleEnd = styled.p`
  align-self: center;
  margin-top: 2rem;
  letter-spacing: 0.3em !important;
  color: ${props => props.theme.accent} !important;
`;
