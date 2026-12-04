import styled from 'styled-components';
import { sectionShell } from '../../UI/surface';

export const StyledAboutSection = styled.section`
  ${sectionShell};
  grid-template-columns: 5fr 7fr;
  column-gap: 6.4rem;
  align-items: center;

  @media ${({ theme }) => theme.bp.desktopXS} {
    grid-template-columns: 1fr;
  }
`;
