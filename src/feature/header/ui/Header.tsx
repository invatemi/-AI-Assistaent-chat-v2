import { FC } from 'react';
import { useTheme } from '../model/headerContext';
import { Button } from '@/shared/Button';
import LightTheme from '@/shared/svg/light-theme.svg?react';
import DarkTheme from '@/shared/svg/dark-theme.svg?react';
import Burger from '@/shared/svg/burger.svg?react';
import Settings from '@/shared/svg/settings.svg?react';
import avatar from '@/shared/img/Avatar.png';
import styles from './Header.module.css';

interface IHeaderProps {
  theme?: 'light' | 'dark';
}

const Header: FC<IHeaderProps> = ({ theme = 'light' }) => {
  const { toggleTheme } = useTheme();

  return (
    <div className="container">
      <div className={styles.headerWrapper} data-theme={theme}>
        <div className={styles.themeSwitcher}>
          <Button
            imgOrSvg={<LightTheme />}
            theme={theme}
            onClick={theme === 'dark' ? toggleTheme : undefined}
            aria-label="Переключить на светлую тему"
          />
          <Button
            imgOrSvg={<DarkTheme />}
            theme={theme}
            onClick={theme === 'light' ? toggleTheme : undefined}
            aria-label="Переключить на тёмную тему"
          />
        </div>

        <div className={styles.controls}>
          <Button imgOrSvg={<Burger />} theme={theme} aria-label="Меню" />
          <Button imgOrSvg={<Settings />} theme={theme} aria-label="Настройки" />
          <Button imgOrSvg={avatar} theme={theme} aria-label="Профиль" />
        </div>
      </div>
    </div>
  );
};

export default Header