import { FC } from "react";
import { useTheme } from "@/feature/header/model/headerContext";
import { Header } from "@/widgets";
import style from "./HeaderSection.module.css"

const HeaderSection : FC = () => {

    const {theme} = useTheme()

    return (
        <header className={theme === 'light' ? style["header"] : style["header-dark"]}>
            <Header/>
        </header>
    )
}

export default HeaderSection