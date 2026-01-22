import { FC } from "react";
import style from "./IconsUser.module.css";

interface IIconsUser {
    imgOrSvg: string;
    alt?: string;
    onClick?: () => void;
}

const IconsUser: FC<IIconsUser> = ({ imgOrSvg, alt = "Картинка профиля", onClick }) => {
    return (
        <div className={style["user-card"]} onClick={onClick}>
            <img className={style["user-card__icon"]} src={imgOrSvg} alt={alt} />
        </div>
    );
};

export default IconsUser;