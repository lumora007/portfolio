import {
  StyledHeroContainer,
  StyledHeroSection,
  StyledHeroMeta,
  StyledScrollCue,
} from '../../styles/Hero/HeroLayout/StyledHeroLayout';
import StyledTextBox from '../../styles/Hero/HeroText/StyledTextBox';
import {
  childHeroTextVariants,
  parentHeroTextVariants,
} from '../../utils/animations';
import { motion, useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n';

const Hero = () => {
  const { t } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? 'noMotion' : 'hidden';

  return (
    <StyledHeroSection id='home'>
      <StyledHeroContainer>
        {/* Keyed on language so the text re-runs its entrance when it changes */}
        <motion.div key={lang}>
          <StyledTextBox
            lang={lang}
            initial={initial}
            animate='visible'
            variants={parentHeroTextVariants}
          >
            <motion.p className='eyebrow' variants={childHeroTextVariants}>
              <span lang='ja'>東京</span> Tokyo, Japan
            </motion.p>
            <motion.h1 variants={childHeroTextVariants}>
              {t('greetings')}
              <span lang={lang}>{t('name')}</span>
              <span>{t('name-end')}</span>
            </motion.h1>
            <motion.h2 variants={childHeroTextVariants}>
              {t('sub-heading')}
            </motion.h2>
            <motion.p variants={childHeroTextVariants}>
              {t('more-info')}
            </motion.p>
            <motion.div className='actions' variants={childHeroTextVariants}>
              <motion.a
                className='primary'
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                href='/Resume_Eito_Shinokura.pdf'
                target='_blank'
                rel='noopener noreferrer'
              >
                {t('resume-btn')}
                <span aria-hidden='true'>↗</span>
              </motion.a>
              <a className='secondary' href='#projects'>
                {t('projects-heading')}
                <span aria-hidden='true'>→</span>
              </a>
            </motion.div>
          </StyledTextBox>
        </motion.div>
      </StyledHeroContainer>

      <StyledHeroMeta aria-hidden='true'>
        <span>35.6762° N</span>
        <span>139.6503° E</span>
      </StyledHeroMeta>
      <StyledScrollCue href='#about' aria-label='Scroll to about section'>
        <span>Scroll</span>
        <i />
      </StyledScrollCue>
    </StyledHeroSection>
  );
};

export default Hero;
