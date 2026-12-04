import i18n from '../../i18n';
import { menuItemVariants } from '../../utils/animations';
import { StyledMenuItem } from '../../styles/Navigation/NavigationMenu/StyledMenuItem';

export const MenuItem = ({ sectionTitle, sectionHref, toggle, index }) => {
  const lang = i18n.resolvedLanguage;
  return (
    <StyledMenuItem lang={lang} variants={menuItemVariants}>
      <a href={sectionHref} onClick={toggle} lang={lang}>
        <span aria-hidden='true'>{String(index + 1).padStart(2, '0')}</span>
        {sectionTitle}
      </a>
    </StyledMenuItem>
  );
};
