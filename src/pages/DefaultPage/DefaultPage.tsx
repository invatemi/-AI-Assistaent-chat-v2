import { FC } from "react";
import { HeaderSection } from "@/entities";
import {InputSection} from "@/entities"
import {ChatSection} from "@/entities"
import { AsideSection } from "@/entities";
import style from "./DefaultPage.module.css"

const DefaultPage : FC = () => {
    return (
        <>
            <HeaderSection/>
            <main className={style["main"]}>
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