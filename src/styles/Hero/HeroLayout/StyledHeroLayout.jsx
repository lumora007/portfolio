import styled, { keyframes } from 'styled-components';

export const StyledHeroSection = styled.section`
  position: relative;
  width: 100%;
  min-height: 100vh;
  /* For mobile browser chrome */
  min-height: 100svh;
  display: flex;
  align-items: flex-end;
  padding: 14rem 0 14rem;
  overflow: hidden;

  /* Local shade on the text side; the castle stays clear on the right */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: linear-gradient(
        100deg,
        rgba(6, 6, 7, 0.78) 0%,
        rgba(6, 6, 7, 0.45) 38%,
        transparent 65%
      ),
      linear-gradient(to top, rgba(6, 6, 7, 0.65), transparent 45%);
  }

  @media ${({ theme }) => theme.bp.tabletL} {
    padding: 12rem 0 12rem;
    &::before {
      background: linear-gradient(
        to top,
        rgba(6, 6, 7, 0.88) 0%,
        rgba(6, 6, 7, 0.55) 55%,
        rgba(6, 6, 7, 0.2) 100%
      );
    }
  }
`;

export const StyledHeroContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 132rem;
  margin: 0 auto;
  padding: 0 10rem;

  @media ${({ theme }) => theme.bp.desktopS} {
    padding: 0 8rem;
  }
  @media ${({ theme }) => theme.bp.tabletL} {
    padding: 0 3.2rem;
  }
  @media ${({ theme }) => theme.bp.mobileL} {
    padding: 0 2.4rem;
  }
`;

export const StyledHeroMeta = styled.div`
  position: absolute;
  top: 50%;
  right: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  writing-mode: vertical-rl;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 1.05rem;
  letter-spacing: 0.2em;
  color: ${({ theme }) => theme.onBackdrop.faint};
  transform: translateY(-50%);

  @media ${({ theme }) => theme.bp.tabletL} {
    display: none;
  }
`;

const drip = keyframes`
  0% { transform: scaleY(0); transform-origin: top; }
  45% { transform: scaleY(1); transform-origin: top; }
  55% { transform: scaleY(1); transform-origin: bottom; }
  100% { transform: scaleY(0); transform-origin: bottom; }
`;

export const StyledScrollCue = styled.a`
  && {
    display: flex;
  }
  position: absolute !important;
  left: 50%;
  bottom: 3.6rem;
  flex-direction: column;
  align-items: center;
  gap: 1.2rem;
  transform: translateX(-50%);
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 1.05rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.onBackdrop.muted};

  & i {
    display: block;
    width: 0.1rem;
    height: 5.6rem;
    background-color: ${({ theme }) => theme.onBackdrop.muted};
    animation: ${drip} 2.4s ${({ theme }) => theme.ease} infinite;
  }

  @media ${({ theme }) => theme.bp.mobileL} {
    display: none !important;
  }
`;
