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
    <div className="  mx-auto contain-content  flex flex-col gap-50">
      <div className="flex justify-end p-11">
        <img
          class="   w-18 h-18"
          onClick={ToggeleTheme}
          src={Img[Theme]}
          alt=""
        />
      </div>

      <div class="flex gap-8 justify-center">
        <button
          className="w-42 h-22 rounded-2xl  bg-red-600 font-bold text-3xl text-white
         hover:bg-red-500"
        >
          Play
        </button>
        <div className="w-94 h-22">
          <p className="font-bold text-4xl text-blue-950">
            Rock Paper Scissors The game
          </p>
        </div>
      </div>

      <Game />
    </div>
  );
};
