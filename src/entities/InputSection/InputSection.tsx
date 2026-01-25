import { FC } from 'react';
import { ChatInput } from '@/feature';
import styles from './InputSection.module.css';

interface IInputSectionProps {
  theme?: 'light' | 'dark';
}

const InputSection: FC<IInputSectionProps> = ({ theme = 'light' }) => {
  return (
    <div className={styles.inputBlock} data-theme={theme}>
      <div className="container">
        <div className={styles.wrapper}>
          <ChatInput theme={theme} />
          <p className={styles.disclaimer}>
            slothGPT can make mistakes. Check our Terms & Conditions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default InputSection