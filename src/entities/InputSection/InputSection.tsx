import { FC } from "react";
import { ChatInput } from "@/feature";
import style from "./InputSection.module.css"

const InputSection : FC = () => {
    return (
        <div className={style["input-block"]}>
            <div className="container">
                <div className={style["input-block__wrapper"]}>
                    <ChatInput/>
                    <p className={style["input-block__txt"]}>slothGPT can make mistakes. Check our Terms & Conditions.</p>
                </div>
            </div>
        </div>
    )
}

export default InputSection