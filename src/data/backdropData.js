// The scroll story told by the fixed page backdrop, from the top of the page
// to the bottom: a castle town, through Edo, Meiji and Shōwa, to present-day
// Tokyo Tower. Each scene ships at two widths (see public/backdrop).
// `position` is the object-position used when the viewport crops the frame,
// chosen to keep the subject in view on portrait screens.
export const backdropScenes = [
  {
    id: 'castle',
    file: '01-castle',
    position: '68% 50%',
    era: { en: 'The castle town', ja: '城下町' },
    period: { en: 'c. 1600', ja: '1600年頃' },
    alt: 'A castle keep above a misty moat at dusk',
  },
  {
    id: 'edo',
    file: '02-edo',
    position: '72% 50%',
    era: { en: 'Edo', ja: '江戸' },
    period: { en: '1603 – 1868', ja: '1603 – 1868' },
    alt: 'Storehouses along an Edo-period canal at nightfall',
  },
  {
    id: 'meiji',
    file: '03-meiji',
    position: '70% 50%',
    era: { en: 'Meiji', ja: '明治' },
    period: { en: '1868 – 1912', ja: '1868 – 1912' },
    alt: 'Gas lamps on a stone bridge beside red-brick buildings in the rain',
  },
  {
    id: 'showa',
    file: '04-showa',
    position: '74% 50%',
    era: { en: 'Shōwa', ja: '昭和' },
    period: { en: '1926 – 1989', ja: '1926 – 1989' },
    alt: 'An elevated expressway curving past towers along a canal at night',
  },
  {
    id: 'tower',
    file: '05-tower',
    position: '76% 50%',
    era: { en: 'Tokyo, today', ja: '令和の東京' },
    period: { en: 'Reiwa', ja: '令和' },
    alt: 'Tokyo Tower lit up among the skyscrapers of Minato at night',
  },
];

export const backdropSrcSet = file =>
  `/backdrop/${file}-960.webp 960w, /backdrop/${file}-1536.webp 1536w`;

// On portrait screens the frame is cropped by height, so it needs ~1.5x the
// viewport height in width.
export const backdropSizes = '(orientation: portrait) 150vh, 100vw';
