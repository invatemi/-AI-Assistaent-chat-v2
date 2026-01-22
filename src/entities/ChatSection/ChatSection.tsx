import { FC } from "react";
import { RootState } from "@/app/store";
import { useSelector } from "react-redux";
import { Message } from "@/widgets";
import { Spin } from "antd";
import style from "./ChatSection.module.css"

const ChatSection : FC = () => {
    const { messages, status } = useSelector((state: RootState) => state.chat);

    return (
        <div className={style["chat-section"]}>
            <div className="container">
                <div className={style["chat-section__wrapper"]}>
                    {messages.map((msg) => (
                        <Message key={msg.id} message={msg}/>
                    ))}
                    {status === 'loading' && (
                        <div className={style["chat-section__loading"]}>
                        <Spin size="small" />
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ChatSection