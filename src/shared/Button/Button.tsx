import { FC, ReactNode, MouseEvent } from "react";
import { useTheme } from "@/feature/header/model/headerContext";
import style from "./Button.module.css";

interface IButtonProps {
  imgOrSvg: string | ReactNode;
  alt?: string;
  className?: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;

}

const Button: FC<IButtonProps> = ({ imgOrSvg, alt = "картинка", className, onClick }) => {

  const { theme } = useTheme()

  const renderContent = () => {
    if (typeof imgOrSvg === "string") {
      return <img className={style["button-background"]} src={imgOrSvg} alt={alt} />;
    }
    return imgOrSvg;
  };

  return (
    <button
      className={`${theme === 'light' ? style["button"] : style["button__dark"]} ${className || ""}`}
      onClick={onClick}
    >
      {renderContent()}
    </button>
  );
};

export default Button;