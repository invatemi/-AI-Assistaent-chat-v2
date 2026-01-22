import { FC, useState } from "react";
import { Button } from "@/shared/Button";
import fastening from "@/shared/svg/fastening.svg"
import arrowUp from "@/shared/svg/arrow-up.svg"
import microphone from "@/shared/svg/microphone.svg"
import { sendMessageToAI } from "../model/chatSlice";
import { useAppDispatch } from "@/app/store";
import style from "./ChatInput.module.css"

const ChatInput : FC =() => {

    const [message, setMessage] = useState("");
    const dispatch = useAppDispatch();

    const handleSubmit = () => {
        if (!message.trim()) return;
        dispatch(sendMessageToAI(message.trim()));
        setMessage("");
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    }

    return (
        <div className={style["chat-input"]}>
            <input className={style["chat-input__field"]} 
                   type="text"
                   placeholder='Введите сообщение...'
                   value={message}
                   onChange={(e) => setMessage(e.target.value)}
                   onKeyDown={handleKeyDown}/>

            <Button className={style["chat-input__fastening"]} imgOrSvg={fastening}/>

            <div className={style["chat-input__tool"]}>
                <Button imgOrSvg={microphone}/>
                <Button imgOrSvg={arrowUp}
                        onClick={handleSubmit}/>
            </div>
        </div>
    )
}

export default ChatInput