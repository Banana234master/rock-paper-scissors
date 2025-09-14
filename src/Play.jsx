import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { Game } from "./Game";
import NightImg from "./assets/Night.svg";
import SunImg from "./assets/Sun.svg";

export const Play = () => {
  const dispatch = useDispatch();
  const { Theme } = useSelector((state) => state);
  const Img = {
    Sun: SunImg,
    Night: NightImg,
  };
  const ToggeleTheme = () => {
    if (Theme === "Night") {
      dispatch({ type: "SET_THEME", payload: "Sun" });
    } else {
      dispatch({ type: "SET_THEME", payload: "Night" });
    }
  };

  return (
    <div className="container mx-auto flex flex-col min-h-screen justify-center items-center ">
      <div className="absolute top-[44px] right-[44px] ">
        <img class="   " onClick={ToggeleTheme} src={Img[Theme]} alt="" />
      </div>

      <div className="flex gap-8 items-center justify-center">
        <Link to="/Game">
          <button className="bg-[#DF2E38] w-[168px] h-[90px] rounded-[14px] text-white font-bold text-[27px] flex items-center justify-center  hover:bg-red-500">
            Play
          </button>
        </Link>

        <p className="text-[37px] font-bold text-[#070A52] leading-tight">
          Rock Paper Scissors
          <br />
          The game
        </p>
      </div>
    </div>
  );
};
