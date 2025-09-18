import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import DarkImg from "../../assets/Theme/Dark.svg";
import LightImg from "../../assets/Theme/Light.svg";

export const ThemeToggels = () => {
  const dispatch = useDispatch();
  const { Theme } = useSelector((state) => state);
  const Img = {
    Light: LightImg,
    Dark: DarkImg,
  };
  useEffect(() => {
    const HtmlEl = document.documentElement;
    if (Theme === "Light") {
      HtmlEl.classList.add("dark");
      localStorage.setItem("theme", "Dark");
    } else {
      HtmlEl.classList.remove("dark");
      localStorage.setItem("theme", "Light");
    }
  }, [Theme]);
  const ToggeleTheme = () => {
    if (Theme === "Dark") {
      dispatch({ type: "SET_THEME", payload: "Light" });
    } else {
      dispatch({ type: "SET_THEME", payload: "Dark" });
    }
  };

  return (
    <div className=" absolute top-11 right-11  cursor-pointer">
      <img
        onClick={ToggeleTheme}
        className="w-15 h-15  "
        src={Img[Theme]}
        alt="кнопка смена режима"
      />
    </div>
  );
};
