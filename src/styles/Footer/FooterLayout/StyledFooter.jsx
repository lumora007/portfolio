import styled from 'styled-components';

export const StyledFooter = styled.footer`
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  margin-top: 8rem;
  color: ${({ theme }) => theme.onBackdrop.text};
  /* Clear sky at the top for the tower, a deep floor for the text */
  background: linear-gradient(
    to bottom,
    transparent 0%,
    transparent 40%,
    rgba(6, 6, 7, 0.55) 70%,
    rgba(6, 6, 7, 0.92) 100%
  );
`;
