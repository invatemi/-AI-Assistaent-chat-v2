import { FC } from "react";
import {IAsideChat} from "../type"
import { Button } from "@/shared/Button";
import { useAppDispatch } from "@/app/store";
import { deleteChat } from "@/feature/ChatInput/model";
import Basket from "@/shared/svg/basket.svg?react"
import style from "./AsideChat.module.css"


const AsideChat : FC<IAsideChat> = ({ chatId, title, isActive, onClick }) => {

    const dispatch = useAppDispatch();

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (confirm(`Удалить чат "${title}"?`)) {
        dispatch(deleteChat(chatId));
        }
    };

    return (
        <div 
        className={`${style["aside-chat__card"]} ${isActive ? style["active"] : ""}`}
        onClick={onClick}
        >
        <p className={style["aside-chat__card-txt"]}>{title}</p>
        <Button
            className={style["aside-chat__card-button"]}
            imgOrSvg={<Basket />}
            onClick={handleDelete}
        />
        </div>
    )
}

export default AsideChat