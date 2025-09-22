import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import DarkImg from "../../assets/Theme/Dark.svg";
import LightImg from "../../assets/Theme/Light.svg";
import { ACTION, THEME } from "../Game/constants/game";

export const ThemeToggles = () => {
  const dispatch = useDispatch();
  const { Theme } = useSelector((state) => state);
  const IMG = {
    [THEME.LIGHT]: LightImg,
    [THEME.DARK]: DarkImg,
  };
  useEffect(() => {
    const HtmlEl = document.documentElement;
    if (Theme === THEME.LIGHT) {
      HtmlEl.classList.add("dark");
      localStorage.setItem("theme", THEME.DARK);
    } else {
      HtmlEl.classList.remove("dark");
      localStorage.setItem("theme", THEME.LIGHT);
    }
  }, [Theme]);
  const ToggleTheme = () => {
    if (Theme === THEME.DARK) {
      dispatch({ type: ACTION.SET_THEME, payload: THEME.LIGHT });
    } else {
      dispatch({ type: ACTION.SET_THEME, payload: THEME.DARK });
    }
  };

  return (
    <div className=" absolute top-8 right-8  cursor-pointer">
      <img
        onClick={ToggleTheme}
        className="w-15 h-15  "
        src={IMG[Theme]}
        alt="кнопка смена режима"
      />
    </div>
  );
};
