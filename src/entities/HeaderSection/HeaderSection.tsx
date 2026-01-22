import { FC } from "react";
import { Header } from "@/widgets";
import style from "./HeaderSection.module.css"

const HeaderSection : FC = () => {
    return (
        <header className={style["header"]}>
            <Header/>
        </header>
    )
}

export default HeaderSection