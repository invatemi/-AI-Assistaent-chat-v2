import { FC, useState } from "react";
import { useTheme } from "@/feature/header/model/headerContext";
import { Button } from "@/shared/Button";
import Fastening from "@/shared/svg/fastening.svg?react"
import ArrowUp from "@/shared/svg/arrow-up.svg?react"
import Microphone from "@/shared/svg/microphone.svg?react"
import { sendMessageToAI } from "../model/chatSlice";
import { useAppDispatch } from "@/app/store";
import style from "./ChatInput.module.css"

const ChatInput : FC =() => {

    const { theme } = useTheme()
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
            <input className={theme === 'light' ? style["chat-input__field"] : style["chat-input__field-dark"]} 
                   type="text"
                   placeholder='Введите сообщение...'
                   value={message}
                   onChange={(e) => setMessage(e.target.value)}
                   onKeyDown={handleKeyDown}/>

            <Button className={`${style["chat-input__fastening"]} ${style["chat-input_button-color"]}`} 
                    imgOrSvg={<Fastening/>}/>

            <div className={style["chat-input__tool"]}>
                <Button imgOrSvg={<Microphone/>}
                        className={style["chat-input_button-color"]}/>
                <Button imgOrSvg={<ArrowUp/>}
                        className={style["chat-input_button-color"]}
                        onClick={handleSubmit}/>
            </div>
        </div>
    )
}

export default ChatInput