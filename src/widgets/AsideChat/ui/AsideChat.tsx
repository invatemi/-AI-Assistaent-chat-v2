import { FC } from "react";
import { useTheme } from "@/feature/header/model/headerContext";
import {IAsideChat} from "../type"
import { Button } from "@/shared/Button";
import { useAppDispatch } from "@/app/store";
import { deleteChat } from "@/feature/chat/model";
import Basket from "@/shared/svg/basket.svg?react"
import style from "./AsideChat.module.css"


const AsideChat : FC<IAsideChat> = ({ chatId, title, isActive, onClick }) => {
    const { theme } = useTheme()
    const dispatch = useAppDispatch();

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (confirm(`Удалить чат "${title}"?`)) {
        dispatch(deleteChat(chatId));
        }
    };

    return (
        <div 
        className={`${theme === 'light' ? style["aside-chat__card"] : style["aside-chat__card-dark"]} ${isActive ? style["active"] : ""}`}
        onClick={onClick}
        >
        <p className={theme === 'light' ? style["aside-chat__card-txt"] : style["aside-chat__card-txt-dark"]}>{title}</p>
        <Button
            className={style["aside-chat__card-button"]}
            imgOrSvg={<Basket />}
            onClick={handleDelete}
        />
        </div>
    )
}

export default AsideChat