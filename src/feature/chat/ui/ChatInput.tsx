import { FC, useState } from 'react';
import { Button } from '@/shared/Button';
import Fastening from '@/shared/svg/fastening.svg?react';
import ArrowUp from '@/shared/svg/arrow-up.svg?react';
import Microphone from '@/shared/svg/microphone.svg?react';
import { sendMessageToAI } from '../model/chatSlice';
import { useAppDispatch } from '@/app/store';
import styles from './ChatInput.module.css';

interface IChatInputProps {
  theme?: 'light' | 'dark';
}

const ChatInput: FC<IChatInputProps> = ({ theme = 'light' }) => {
  const [message, setMessage] = useState('');
  const dispatch = useAppDispatch();

  const handleSubmit = () => {
    if (!message.trim()) return;
    dispatch(sendMessageToAI(message.trim()));
    setMessage('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className={styles.chatInput} data-theme={theme}>
      <input
        className={styles.inputField}
        type="text"
        placeholder="Введите сообщение..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        aria-label="Поле ввода сообщения"
      />

      <Button
        className={styles.attachmentButton}
        imgOrSvg={<Fastening />}
        theme={theme}
        aria-label="Прикрепить файл"
      />

      <div className={styles.controls}>
        <Button
          imgOrSvg={<Microphone />}
          theme={theme}
          className={styles.actionButton}
          aria-label="Голосовой ввод"
        />
        <Button
          imgOrSvg={<ArrowUp />}
          theme={theme}
          className={styles.actionButton}
          onClick={handleSubmit}
          aria-label="Отправить сообщение"
        />
      </div>
    </div>
  );
};

export default ChatInput