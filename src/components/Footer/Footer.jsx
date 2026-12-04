import NavMenu from '../Navigation/NavMenu';
import { StyledFooter } from '../../styles/Footer/FooterLayout/StyledFooter';
import { StyledFooterContent } from '../../styles/Footer/FooterContent/StyledFooterContent';
import { StyledFooterNavContainer } from '../../styles/Footer/FooterContent/StyledFooterNavContainer';
import {
  StyledContactInfoContainer,
  StyledContactInfo,
  StyledContactHeadline,
  StyledFooterBase,
} from '../../styles/Footer/FooterContent/StyledContactInfoContainer';
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n';

const EMAIL = 'cozmo8110@gmail.com';
const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Edogawa%202-32-31%2C%20Edogawa%2C%20Tokyo%20132-0013';

// The footer is the last stop of the backdrop story: it keeps the upper part
// of the screen empty so Tokyo Tower stands clear above the contact details.
const Footer = () => {
  const { t } = useTranslation();
  const lang = i18n.resolvedLanguage;
  return (
    <StyledFooter>
      <StyledFooterContent>
        <StyledContactInfoContainer>
          <StyledContactHeadline lang={lang}>
            <span>{t('footer-contact')}</span>
            <a href={`mailto:${EMAIL}`}>
              {EMAIL}
              <i aria-hidden='true'>↗</i>
            </a>
          </StyledContactHeadline>
        </StyledContactInfoContainer>

        <StyledFooterBase>
          <StyledContactInfo lang={lang}>
            <li>
              <span>{t('footer-contact')}</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <span>GitHub</span>
              <a
                href='https://github.com/pokemon918'
                target='_blank'
                rel='noreferrer noopener'
              >
                github.com/pokemon918
              </a>
            </li>
            <li>
              <span>{t('footer-location')}</span>
              <a href={MAP_URL} target='_blank' rel='noreferrer noopener'>
                {t('footer-address')}
              </a>
            </li>
          </StyledContactInfo>
          <StyledFooterNavContainer aria-label='Footer'>
            <NavMenu />
          </StyledFooterNavContainer>
        </StyledFooterBase>

        <StyledFooterBase $small>
          <p>{t('footer-message')}</p>
          <p>
            © {new Date().getFullYear()} · <span lang='ja'>東京タワー</span>, Tokyo
          </p>
        </StyledFooterBase>
      </StyledFooterContent>
    </StyledFooter>
  );
};

export default Footer;
