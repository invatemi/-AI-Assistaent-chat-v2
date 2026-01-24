import { FC } from "react";
import { useTheme } from "@/feature/header/model/headerContext";
import { HeaderSection } from "@/entities";
import {InputSection} from "@/entities"
import {ChatSection} from "@/entities"
import { AsideSection } from "@/entities";
import style from "./DefaultPage.module.css"

const DefaultPage : FC = () => {

    const { theme } = useTheme()

    return (
        <>
            <HeaderSection/>
            <main className={theme === 'light' ? style["main"] : style["main__dark"]}>
                <AsideSection/>
                <div className={style["main-card__block"]}>
                    <ChatSection/>
                    <InputSection/>
                </div>
            </main>
        </>
    )
}

export default DefaultPage