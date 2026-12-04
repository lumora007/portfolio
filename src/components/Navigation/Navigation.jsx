import { useCycle, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';
import { MenuToggle } from './MenuToggle';
import NavMenu from './NavMenu';
import { StyledNavigationContainer } from '../../styles/Navigation/NavigationLayout/StyledNavigationContainer';
import { StyledNavigationBg } from '../../styles/Navigation/NavigationLayout/StyledNavigationBg';
import {
  StyledHeaderBar,
  StyledWordmark,
  StyledInlineNav,
  StyledHeaderActions,
  StyledIconButton,
} from '../../styles/Navigation/NavigationLayout/StyledHeaderBar';
import { menubarVariants } from '../../utils/animations';
import { useGlobalContext } from '../../Context/Context';
import DarkModeSVG from '/src/assets/icons/moon.svg';
import LightModeSVG from '/src/assets/icons/sun.svg';

const Navigation = () => {
  const [isOpen, toggleOpen] = useCycle(false, true);
  const [scrolled, setScrolled] = useState(false);
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useGlobalContext();
  const shouldReduceMotion = useReducedMotion();
  const lang = i18n.resolvedLanguage;

  // The bar turns into a frosted strip once the page moves under it
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll and close on Escape while the full-screen menu is open
  useEffect(() => {
    if (!isOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = event => event.key === 'Escape' && toggleOpen();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, toggleOpen]);

  const toggleLanguage = () => {
    i18next.changeLanguage(lang === 'en' ? 'ja' : 'en');
  };

  const sections = t('navigation', { returnObjects: true });
  const links = Array.isArray(sections)
    ? sections.filter(section => section.href !== '/#home')
    : [];

  return (
    <header>
      <StyledHeaderBar $scrolled={scrolled || isOpen}>
        <StyledWordmark href='/#home' aria-label='Eito Shinokura — home'>
          <i aria-hidden='true' />
          <span>Eito Shinokura</span>
          <em lang='ja'>東京</em>
        </StyledWordmark>

        <StyledInlineNav aria-label='Primary'>
          <ul>
            {links.map(section => (
              <li key={section.href}>
                <a href={section.href} lang={lang}>
                  {section.menuTitle}
                </a>
              </li>
            ))}
          </ul>
        </StyledInlineNav>

        <StyledHeaderActions>
          <StyledIconButton
            type='button'
            onClick={toggleLanguage}
            aria-label='Change language'
            $text
          >
            <span className={lang === 'en' ? 'on' : ''}>EN</span>
            <span>/</span>
            <span lang='ja' className={lang === 'ja' ? 'on' : ''}>
              日本語
            </span>
          </StyledIconButton>
          <StyledIconButton
            type='button'
            onClick={toggleTheme}
            aria-label={
              theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
            }
            whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          >
            {theme === 'light' ? <DarkModeSVG /> : <LightModeSVG />}
          </StyledIconButton>
        </StyledHeaderActions>
      </StyledHeaderBar>

      <StyledNavigationContainer
        initial={false}
        animate={isOpen ? 'open' : 'closed'}
        id='mainnav'
        aria-label='Site menu'
      >
        <MenuToggle isOpen={isOpen} toggle={() => toggleOpen()} />
        <StyledNavigationBg aria-hidden='true' variants={menubarVariants} />
        <NavMenu toggle={() => toggleOpen()} />
      </StyledNavigationContainer>
    </header>
  );
};

export default Navigation;
