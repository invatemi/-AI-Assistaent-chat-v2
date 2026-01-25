import { FC } from 'react';
import { Header } from '@/widgets';
import styles from './HeaderSection.module.css';

interface IHeaderSectionProps {
  theme?: 'light' | 'dark';
}

const HeaderSection: FC<IHeaderSectionProps> = ({ theme = 'light' }) => {
  return (
    <header className={styles.header} data-theme={theme}>
      <Header theme={theme} />
    </header>
  );
};

export default HeaderSection