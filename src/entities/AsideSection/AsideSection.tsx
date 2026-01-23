import { FC } from "react";
import { Button } from "@/shared/Button";
import { AsideChat } from "@/widgets/AsideChat";
import { useAppDispatch } from "@/app/store";
import { useSelector } from "react-redux";
import { RootState } from "@/app/store";
import { createChat } from "@/feature/ChatInput/model";
import { setActiveChat } from "@/feature/ChatInput/model";
import Pencil from "@/shared/svg/pencil.svg?react"
import style from "./AsideSection.module.css";

const AsideSection : FC = () => {

    const dispatch = useAppDispatch();
    const { chatList, activeChatId } = useSelector((state: RootState) => state.chat);

    const handleNewChat = () => {
         const title = prompt('Название чата:', 'Новый чат')?.trim() || 'Новый чат';
         dispatch(createChat({ title }));
    }

    return (
        <aside className={style["aside-card"]}>
            <div className={style["aside-card__wrapper"]}>
                <p className={style["aside-card__txt"]}>Chats</p>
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