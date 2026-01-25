import { FC } from 'react';
import { IAsideChatProps } from '../type';
import { Button } from '@/shared/Button';
import { useAppDispatch } from '@/app/store';
import { deleteChat } from '@/feature/chat/model';
import Basket from '@/shared/svg/basket.svg?react';
import styles from './AsideChat.module.css';

const AsideChat: FC<IAsideChatProps> = ({
    chatId,
    title,
    isActive,
    theme = 'light',
    onClick,
}) => {
  const dispatch = useAppDispatch();

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Удалить чат "${title}"?`)) {
      dispatch(deleteChat(chatId));
    }
  };

  return (
    <div
      className={`${styles.asideChatCard} ${isActive ? styles.active : ''}`}
      data-theme={theme}
      onClick={onClick}
    >
      <p className={styles.asideChatTitle}>{title}</p>
      <Button
        className={styles.deleteButton}
        imgOrSvg={<Basket />}
        theme={theme}
        onClick={handleDelete}
      />
    </div>
  );
};

export default AsideChat