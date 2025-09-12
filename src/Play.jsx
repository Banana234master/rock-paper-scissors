import { useDispatch, useSelector } from "react-redux";

import { Game } from "./Game";
import NightImg from "./assets/Night.svg";
import SunImg from "./assets/Sun.svg";

import "./index.css";

export const Play = () => {
  const dispatch = useDispatch();
  const { Theme } = useSelector((state) => state);
  const Img = {
    Sun: SunImg,
    Night: NightImg,
  };
  const ToggeleTheme = () => {
    if (Theme === "Sun") {
      dispatch({ type: "SET_THEME", payload: "Night" });
    } else {
      dispatch({ type: "SET_THEME", payload: "Sun" });
    }
  };

  return (
    <div>
      <img onClick={ToggeleTheme} src={Img[Theme]} alt="" />
      <button>Play</button>
      <p>Rock Paper Scissors The game</p>
      {/* <Game /> */}
    </div>
  );
};
