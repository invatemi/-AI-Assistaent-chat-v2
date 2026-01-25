import { FC } from "react";
import { Button } from "@/shared/Button";
import { AsideChat } from "@/widgets/AsideChat";
import { useAppDispatch } from "@/app/store";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";
import { createChat } from "@/feature/chat/model";
import { setActiveChat } from "@/feature/chat/model";
import Pencil from "@/shared/svg/pencil.svg?react"
import style from "./AsideSection.module.css";

interface IAsideSectionProps {
    theme? : 'light' | 'dark'
}

const AsideSection : FC<IAsideSectionProps> = ({ theme = 'light' }) => {

    const dispatch = useAppDispatch();
    const { chatList, activeChatId } = useSelector((state: RootState) => state.chat);

    const handleNewChat = () => {
         const title = prompt('Название чата:', 'Новый чат')?.trim() || 'Новый чат';
         dispatch(createChat({ title }));
    }

    return (
        <aside className={style.asideCard} data-theme={theme}>
        <div className={style.asideCardWrapper}>
            <p className={style.asideCardTitle}>Chats</p>
            <Button imgOrSvg={<Pencil />} theme={theme} onClick={handleNewChat} />
        </div>

        {chatList.map((chat) => (
            <AsideChat
            key={chat.id}
            chatId={chat.id}
            title={chat.title}
            isActive={chat.id === activeChatId}
            theme={theme}
            onClick={() => dispatch(setActiveChat(chat.id))}
            />
        ))}
        </aside>
    )
}

export default AsideSection