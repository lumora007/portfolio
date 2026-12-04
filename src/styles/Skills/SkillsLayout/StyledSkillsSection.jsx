import styled from 'styled-components';
import { sectionShell, surfacePanel } from '../../UI/surface';

export const StyledSkillsSection = styled.section`
  ${sectionShell};
`;

export const StyledSkillsContainer = styled.div`
  ${surfacePanel};
  padding: 4.8rem;

  @media ${({ theme }) => theme.bp.tabletL} {
    padding: 3.2rem 2.4rem;
  }
`;
