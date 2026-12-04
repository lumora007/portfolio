import { StyledAboutSection } from '../../styles/About/AboutLayout/StyledAboutLayout';
import { StyledAboutTextContainer } from '../../styles/About/AboutText/StyledAboutTextContainer';
import {
  StyledPictureContainer,
  StyledPictureCollage,
  StyledLandscapeContainer,
  StyledPortraitContainer,
} from '../../styles/About/AboutPictures/StyledAboutPictures';
import { picturesTextVariants } from '../../utils/animations';
import { useReducedMotion } from 'framer-motion';
import { StyledSectionHeading } from '../../styles/UI/StyledSectionHeading';
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n';

const About = () => {
  const { t } = useTranslation();
  const lang = i18n.resolvedLanguage;
  const shouldReduceMotion = useReducedMotion();
  return (
    <StyledAboutSection>
      <StyledSectionHeading lang={lang}>
        <h2 id='about'> {t('about-heading')}</h2>
      </StyledSectionHeading>

      <StyledPictureContainer
        initial={shouldReduceMotion ? 'noMotion' : 'hidden'}
        whileInView='visible'
        viewport={{ once: true, amount: 0.3 }}
        variants={picturesTextVariants}
      >
        <StyledPictureCollage>
          <StyledLandscapeContainer>
            <picture>
              <source type='image/jpeg' srcSet='/rasters/bg.png' />
              <img
                src='/rasters/bg.png'
                alt='Misty Japanese mountain landscape with a pagoda'
                loading='lazy'
              />
            </picture>
          </StyledLandscapeContainer>
          <StyledPortraitContainer>
            <picture>
              <source type='image/webp' srcSet='/rasters/eito.webp' />
              <img
                src='/rasters/eito.webp'
                alt='Portrait of Eito Shinokura'
                loading='lazy'
              />
            </picture>
          </StyledPortraitContainer>
        </StyledPictureCollage>
      </StyledPictureContainer>

      <StyledAboutTextContainer
        initial={shouldReduceMotion ? 'noMotion' : 'hidden'}
        whileInView='visible'
        viewport={{ once: true, amount: 0.3 }}
        variants={picturesTextVariants}
      >
        <p>{t('about-text-top')}</p>
        <p>{t('about-text-bottom')}</p>
      </StyledAboutTextContainer>
    </StyledAboutSection>
  );
};

export default About;
