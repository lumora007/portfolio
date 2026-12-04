import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useTheme } from 'styled-components';
import {
  backdropScenes,
  backdropSizes,
  backdropSrcSet,
} from '../../data/backdropData';
import {
  StyledBackdrop,
  StyledBackdropLayer,
  StyledBackdropScrim,
  StyledBackdropGrain,
  StyledEraCaption,
} from '../../styles/Backdrop/StyledBackdrop';
import { useTranslation } from 'react-i18next';
import { useGlobalContext } from '../../Context/Context';

const LAST = backdropScenes.length - 1;
const SEGMENT = 1 / LAST;

// Subscribe to a motion value across framer-motion versions
const subscribe = (value, callback) =>
  value.on ? value.on('change', callback) : value.onChange(callback);

/*
 * One scene. Scenes are stacked in order and each later scene fades in over
 * the one before it, so there is never a half-and-half blend of two unrelated
 * frames, only a dissolve into the next era. While a scene is on screen it
 * drifts upward and settles from a slight zoom, which gives the depth.
 */
const BackdropLayer = ({ scene, index, progress, reduceMotion, armed }) => {
  const centre = index * SEGMENT;
  const fadeStart = index === 0 ? -1 : centre - SEGMENT * 0.8;
  const fadeEnd = index === 0 ? 0 : centre - SEGMENT * 0.2;
  const exit = Math.min(centre + SEGMENT, 1.0001);

  const opacity = useTransform(progress, [fadeStart, fadeEnd], [0, 1]);
  const scale = useTransform(
    progress,
    [fadeStart, exit],
    reduceMotion ? [1, 1] : [1.12, 1.0]
  );
  const y = useTransform(
    progress,
    [fadeStart, exit],
    reduceMotion ? ['0%', '0%'] : ['3%', '-3%']
  );

  // Only the first scene loads with the page; the rest wait for idle time so
  // they never compete with the first paint.
  const shouldLoad = index === 0 || armed;

  return (
    <StyledBackdropLayer style={{ opacity }} aria-hidden='true'>
      {shouldLoad && (
        <motion.img
          style={{ scale, y, objectPosition: scene.position }}
          srcSet={backdropSrcSet(scene.file)}
          sizes={backdropSizes}
          src={`/backdrop/${scene.file}-1536.webp`}
          alt=''
          decoding='async'
          fetchpriority={index === 0 ? 'high' : 'low'}
          draggable='false'
        />
      )}
    </StyledBackdropLayer>
  );
};

const ScrollBackdrop = () => {
  const theme = useTheme();
  const reduceMotion = useReducedMotion();
  // useTranslation re-renders the caption when the language changes
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage === 'ja' ? 'ja' : 'en';
  const { atBottom } = useGlobalContext();
  const [armed, setArmed] = useState(false);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll();
  // A light spring smooths wheel steps into a continuous glide
  const smoothed = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 32,
    restDelta: 0.0005,
  });
  const progress = reduceMotion ? scrollYProgress : smoothed;

  // The scrim is lightest at the very top (the castle) and at the very bottom
  // (Tokyo Tower), and steady over the content in between.
  const { scrim } = theme.backdrop;
  const scrimOpacity = useTransform(
    progress,
    [0, 0.05, 0.9, 1],
    [scrim * 0.55, scrim, scrim, scrim * 0.6]
  );

  useEffect(() => {
    const arm = () => setArmed(true);
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(arm, { timeout: 2500 })
      : window.setTimeout(arm, 1200);
    window.addEventListener('scroll', arm, { once: true, passive: true });
    return () => {
      window.cancelIdleCallback
        ? window.cancelIdleCallback(idle)
        : window.clearTimeout(idle);
      window.removeEventListener('scroll', arm);
    };
  }, []);

  useEffect(() => {
    const update = value => {
      const next = Math.min(LAST, Math.max(0, Math.round(value / SEGMENT)));
      setActive(current => (current === next ? current : next));
    };
    update(scrollYProgress.get());
    return subscribe(scrollYProgress, update);
  }, [scrollYProgress]);

  const scene = backdropScenes[active];

  return (
    <>
      <StyledBackdrop aria-hidden='true'>
        {backdropScenes.map((item, index) => (
          <BackdropLayer
            key={item.id}
            scene={item}
            index={index}
            progress={progress}
            reduceMotion={reduceMotion}
            armed={armed}
          />
        ))}
        <StyledBackdropScrim style={{ opacity: scrimOpacity }} />
        <StyledBackdropGrain />
      </StyledBackdrop>

      <StyledEraCaption aria-hidden='true' $hidden={atBottom}>
        <span>
          {String(active + 1).padStart(2, '0')}
          <em> / {String(backdropScenes.length).padStart(2, '0')}</em>
        </span>
        <i />
        <AnimatePresence mode='wait' initial={false}>
          <motion.span
            key={`${scene.id}-${lang}`}
            initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <strong>{scene.era[lang]}</strong>
            {scene.period[lang]}
          </motion.span>
        </AnimatePresence>
      </StyledEraCaption>
    </>
  );
};

export default ScrollBackdrop;
