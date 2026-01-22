import { FC } from "react";
import { Button } from "@/shared/Button";
import lightTheme from "@/shared/svg/light-theme.svg"
import darckTheme from "@/shared/svg/darck-theme.svg"
import burger from "@/shared/svg/burger.svg"
import settings from "@/shared/svg/settings.svg"
import avatar from "@/shared/img/Avatar.png"
import style from "./Header.module.css"

const Header : FC = () => {
    return (
            <div className="container">
                <div className={style["header-wrapper"]}>
                    <div className={style["header-theme"]}>
                        <Button imgOrSvg={lightTheme}/>
                        <Button imgOrSvg={darckTheme}/>
                    </div>
                    <div className={style["header-settings"]}>
                        <Button imgOrSvg={burger}/>
                        <Button imgOrSvg={settings}/>
                        <Button imgOrSvg={avatar}/>
                    </div>
                </div>
            </div>
    )
}

export default Header