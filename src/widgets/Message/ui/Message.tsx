import { FC } from "react"
import { useTheme } from "@/feature/header/model/headerContext";
import { IMessage } from "../lib"
import { IconsUser } from "@/shared/IconsUser";
import avatarUser from "@/shared/img/Avatar.png"
import avatarAI from "@/shared/img/AvatarAI.png";
import style from "./Message.module.css"

const Message : FC<{ message: IMessage }> = ({message}) => {

    const { theme } = useTheme()
    const isUser = message.role == 'user'
    const username = isUser ? "Ты" : "slothGPT";
    const avatar = isUser ? avatarUser : avatarAI;
    const date = new Date(message.timestamp).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });

    return (
        <div className={style["message-card"]}>
            <IconsUser imgOrSvg={avatar}/>
            <div className={style["message-card__wrapper"]}>
                <div className={style["message-card__wrapper-date"]}>
                    <p className={theme === 'light' ? style["message-card__wrapper-username"] : style["message-card__wrapper-username-dark"]}>{username}</p>
                    <p className={style["message-card__wrapper-time"]}>{date}</p>
                </div>
                <p className={theme === 'light' ? style["message-card__some-txt"] : style["message-card__some-txt-dark"]}>{message.content}</p>
            </div>
        </div>
    )
}

export default Message