import { FC } from "react";
import style from "./Button.module.css"

interface IButtonProps {
    imgOrSvg : string;
    alt? : string;
    className?: string;
    onClick? : () => void
}

const Button : FC<IButtonProps> = ({imgOrSvg, alt="картинка", className, onClick}) => {
    return <button  className={`${style["button"]} ${className || ""}`} onClick={onClick}>
                <img className={style["button-background"]} src={imgOrSvg} alt={alt} />
            </button>
}

export default Button