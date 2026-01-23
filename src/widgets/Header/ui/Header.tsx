import { FC } from "react";
import { Button } from "@/shared/Button";
import LightTheme from "@/shared/svg/light-theme.svg?react";
import DarkTheme from "@/shared/svg/dark-theme.svg?react"
import Burger from "@/shared/svg/burger.svg?react"
import Settings from "@/shared/svg/settings.svg?react"
import avatar from "@/shared/img/Avatar.png"
import style from "./Header.module.css"

const Header : FC = () => {
    return (
            <div className="container">
                <div className={style["header-wrapper"]}>
                    <div className={style["header-theme"]}>
                        <Button imgOrSvg={<LightTheme/>}/>
                        <Button imgOrSvg={<DarkTheme/>}/>
                    </div>
                    <div className={style["header-settings"]}>
                        <Button imgOrSvg={<Burger/>}/>
                        <Button imgOrSvg={<Settings/>}/>
                        <Button imgOrSvg={avatar}/>
                    </div>
                </div>
            </div>
    )
}

export default Header