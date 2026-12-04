import { css } from 'styled-components';

// Frosted panel that sits on the photographic backdrop. It carries its own
// text colour, so anything inside reads correctly in both themes.
export const surfacePanel = css`
  background-color: ${({ theme }) => theme.surface.bg};
  color: ${({ theme }) => theme.surface.text};
  border: 0.1rem solid ${({ theme }) => theme.surface.border};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.surface.shadow};
  backdrop-filter: blur(1.8rem) saturate(1.1);
  -webkit-backdrop-filter: blur(1.8rem) saturate(1.1);

  @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
    background-color: ${({ theme }) => theme.surface.bgSolid};
  }
`;

// Interactive panel: lifts and sharpens its border on hover
export const surfaceHover = css`
  transition: transform 0.5s ${({ theme }) => theme.ease},
    border-color 0.4s ${({ theme }) => theme.ease},
    background-color 0.4s ${({ theme }) => theme.ease};

  @media (hover: hover) {
    &:hover {
      transform: translateY(-0.4rem);
      border-color: ${({ theme }) => theme.surface.borderHover};
      background-color: ${({ theme }) => theme.surface.bgHover};
    }
  }
`;

// Small tag used for technologies and post tags
export const chip = css`
  padding: 0.6rem 1.2rem;
  border-radius: 10rem;
  background-color: ${({ theme }) => theme.surface.chipBg};
  color: ${({ theme }) => theme.surface.chipText};
  border: 0.1rem solid ${({ theme }) => theme.surface.border};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 1.15rem;
  font-weight: 400;
  letter-spacing: 0.02em;
  line-height: 1.4;
`;

// Uppercase mono label for dates, periods and metadata
export const eyebrow = css`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 1.15rem;
  font-weight: 400;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;

// Outlined pill button / link
export const pillButton = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 1.4rem 2.6rem;
  border-radius: 10rem;
  border: 0.1rem solid ${({ theme }) => theme.onBackdrop.line};
  background-color: rgba(10, 10, 11, 0.35);
  backdrop-filter: blur(1rem);
  -webkit-backdrop-filter: blur(1rem);
  color: ${({ theme }) => theme.onBackdrop.text};
  font-family: ${({ theme }) => theme.fonts.primary};
  font-size: 1.4rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: capitalize;
  line-height: 1;
  transition: border-color 0.4s ${({ theme }) => theme.ease},
    background-color 0.4s ${({ theme }) => theme.ease},
    color 0.4s ${({ theme }) => theme.ease};

  &:hover {
    color: #fff;
    border-color: ${({ theme }) => theme.accent};
    background-color: ${({ theme }) => theme.accent};
  }
`;

// Shared section frame: one content width and rhythm for every section
export const sectionShell = css`
  position: relative;
  display: grid;
  grid-template-columns: 1fr;
  row-gap: 6.4rem;
  width: 100%;
  max-width: 132rem;
  margin: 0 auto;
  padding: 16rem 10rem 4rem;

  @media ${({ theme }) => theme.bp.desktopS} {
    padding: 14rem 8rem 4rem;
  }
  @media ${({ theme }) => theme.bp.tabletL} {
    row-gap: 4.8rem;
    padding: 12rem 3.2rem 2rem;
  }
  @media ${({ theme }) => theme.bp.mobileL} {
    padding: 10rem 2rem 2rem;
  }
`;
