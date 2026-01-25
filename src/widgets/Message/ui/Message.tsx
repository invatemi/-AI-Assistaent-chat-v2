import { FC } from 'react';
import { IMessageProps } from '../lib';
import { IconsUser } from '@/shared/IconsUser';
import avatarUser from '@/shared/img/Avatar.png';
import avatarAI from '@/shared/img/AvatarAI.png';
import styles from './Message.module.css';

const Message: FC<IMessageProps> = ({ message, theme = 'light' }) => {
  const isUser = message.role === 'user';
  const username = isUser ? 'Ты' : 'slothGPT';
  const avatar = isUser ? avatarUser : avatarAI;
  const date = new Date(message.timestamp).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={styles.messageCard} data-theme={theme}>
      <IconsUser imgOrSvg={avatar} />
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <p className={styles.username}>{username}</p>
          <p className={styles.timestamp}>{date}</p>
        </div>
        <p className={styles.content}>{message.content}</p>
      </div>
    </div>
  );
};

export default Message