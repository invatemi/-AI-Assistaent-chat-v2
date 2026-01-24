import { FC } from "react";
import { useTheme } from "@/feature/header/model/headerContext";
import { ChatInput } from "@/feature";
import style from "./InputSection.module.css"

const InputSection : FC = () => {
    const { theme } = useTheme()

    return (
        <div className={theme === 'light' ? style["input-block"] : style["input-block__dark"]}>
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