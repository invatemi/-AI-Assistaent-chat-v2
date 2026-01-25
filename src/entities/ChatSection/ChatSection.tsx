import { FC, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/app/store';
import { Message } from '@/widgets';
import { Spin } from 'antd';
import styles from './ChatSection.module.css';

interface IChatSectionProps {
  theme?: 'light' | 'dark';
}

const ChatSection: FC<IChatSectionProps> = ({ theme = 'light' }) => {
  const { chats, activeChatId, status } = useSelector((state: RootState) => state.chat);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const messages = activeChatId ? chats[activeChatId] || [] : [];
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, status]);

  return (
    <div className={styles.chatSection} data-theme={theme}>
      <div className={styles.container}>
        <div className={styles.scroller}>
          <div className={styles.wrapper} id="chat-wrapper">
            {messages.map((msg) => (
              <Message key={msg.id} message={msg} theme={theme} />
            ))}
            {status === 'loading' && (
              <div className={styles.loadingIndicator}>
                <Spin size="small" />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className={styles.fadeTop} />
          <div className={styles.fadeBottom} />
        </div>
      </div>
    </div>
  );
};

export default ChatSection