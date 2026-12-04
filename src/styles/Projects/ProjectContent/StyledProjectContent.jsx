import styled from 'styled-components';
import { chip, eyebrow } from '../../UI/surface';

export const StyledProjectContent = styled.div`
  display: flex;
  flex-direction: column;
  padding: 4.4rem 4.4rem 3.6rem;

  @media ${({ theme }) => theme.bp.tabletL} {
    padding: 3.2rem 2.8rem 2.8rem;
  }
`;

export const StyledProjectContentBorder = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;

  /* Period or "project" tag, with the running project number */
  & > span {
    ${eyebrow};
    display: flex;
    align-items: center;
    gap: 1.2rem;
    color: ${({ theme }) => theme.surface.muted};

    &::before {
      content: counter(project, decimal-leading-zero);
      color: ${({ theme }) => theme.accent};
    }
  }

  & h3 {
    margin: 1.6rem 0 1.8rem;
    font-size: clamp(2.4rem, 2.4vw, 3.2rem);
    font-weight: 400;
    letter-spacing: -0.025em;
    color: ${({ theme }) => theme.surface.text};
  }

  /* Technologies */
  & > ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
    margin-top: 2.4rem;

    & li {
      ${chip};
    }
  }

  /* Repository / live links */
  & > div {
    margin-top: auto;
    padding-top: 2.8rem;

    & ul {
      display: flex;
      gap: 1rem;
    }

    & a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 4.4rem;
      height: 4.4rem;
      border-radius: 50%;
      border: 0.1rem solid ${({ theme }) => theme.surface.border};
      color: ${({ theme }) => theme.surface.text};
      transition: border-color 0.4s ${({ theme }) => theme.ease},
        background-color 0.4s ${({ theme }) => theme.ease},
        color 0.4s ${({ theme }) => theme.ease};

      &:hover {
        color: #fff;
        background-color: ${({ theme }) => theme.accent};
        border-color: ${({ theme }) => theme.accent};
      }
    }

    & svg {
      width: 1.8rem;
      height: 1.8rem;
      stroke-width: 1.6;
    }
  }
`;
