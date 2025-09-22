import { Link } from "react-router-dom";

import { ThemeToggels } from "../Theme/ThemeToggels";

export const Play = () => {
  return (
    <div className="container mx-auto flex flex-col min-h-screen justify-center items-center ">
      <div className="flex gap-8 items-center justify-center">
        <ThemeToggels />
        <Link to="/game">
          <button
            className="flex items-center justify-center cursor-pointer
            w-pbtn-w h-pbtn-h rounded-2xl text-play-button-text
          bg-[#DF2E38]  hover:bg-red-500 dark:bg-[#2751A3] dark:hover:bg-blue-500 text-white font-bold   "
          >
            Play
          </button>
        </Link>

        <h1
          className="text-play-text 
         font-bold text-[#070A52] dark:text-[#BEBFD1] leading-tight"
        >
          Rock Paper Scissors
          <br />
          The game
        </h1>
      </div>
    </div>
  );
};
