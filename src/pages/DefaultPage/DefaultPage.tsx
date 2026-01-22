import { FC } from "react";
import { HeaderSection } from "@/entities";
import {InputSection} from "@/entities"
import {ChatSection} from "@/entities"
import style from "./DefaultPage.module.css"

const DefaultPage : FC = () => {
    return (
        <>
            <HeaderSection/>
            <main className={style["main"]}>
                <ChatSection/>
                <InputSection/>
            </main>
        </>
    )
}

export default DefaultPage