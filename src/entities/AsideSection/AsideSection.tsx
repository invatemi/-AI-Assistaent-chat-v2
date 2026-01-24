import { FC } from "react";
import { useTheme } from "@/feature/header/model/headerContext";
import { Button } from "@/shared/Button";
import { AsideChat } from "@/widgets/AsideChat";
import { useAppDispatch } from "@/app/store";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";
import { createChat } from "@/feature/chat/model";
import { setActiveChat } from "@/feature/chat/model";
import Pencil from "@/shared/svg/pencil.svg?react"
import style from "./AsideSection.module.css";

const AsideSection : FC = () => {

    const dispatch = useAppDispatch();
    const { chatList, activeChatId } = useSelector((state: RootState) => state.chat);
    const { theme } = useTheme()

    const handleNewChat = () => {
         const title = prompt('Название чата:', 'Новый чат')?.trim() || 'Новый чат';
         dispatch(createChat({ title }));
    }

    return (
        <aside className={theme === 'light' ? style["aside-card"] : style["aside-card__dark"]}>
            <div className={style["aside-card__wrapper"]}>
                <p className={theme === 'light' ? style["aside-card__txt"] : style["aside-card__txt-dark"]}>Chats</p>
                <Button imgOrSvg={<Pencil />} onClick={handleNewChat} />
            </div>

            {
                chatList.map(chats => (
                    <AsideChat key={chats.id}
                               chatId={chats.id}
                               title={chats.title}
                               isActive={chats.id === activeChatId}
                               onClick={() => dispatch(setActiveChat(chats.id))}/>
                ))
            }
        </aside>
    )
}

export default AsideSection