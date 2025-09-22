import { useDispatch, useSelector } from "react-redux";

import PaperImg from "../../assets/Game/Paper.svg";
import RockImg from "../../assets/Game/Rock.svg";
import ScissorsImg from "../../assets/Game/Scissors.svg";
import { ACTION, CHOICE } from "../Game/constants/game";
import { ThemeToggles } from "../Theme/ThemeToggles";
import { MESSAGE } from "./constants/message";
import { GetComputerChoice } from "./utils/GetComputerChoice";

export const Game = () => {
  const Dispatch = useDispatch();
  const { PlayerChoice, ComputerChoice, Message, PlayerScore, ComputerScore } =
    useSelector((state) => state);
  const IMAGES = {
    PAPER: PaperImg,
    ROCK: RockImg,
    SCISSORS: ScissorsImg,
  };

  // логика победы
  const CheckGameStatus = (Player, Computer) => {
    if (
      (Player === CHOICE.PAPER && Computer === CHOICE.ROCK) ||
      (Player === CHOICE.ROCK && Computer === CHOICE.SCISSORS) ||
      (Player === CHOICE.SCISSORS && Computer === CHOICE.PAPER)
    ) {
      Dispatch({ type: ACTION.INCREMENT_PLAYER_SCORE });
      Dispatch({ type: ACTION.SET_MESSAGE, payload: MESSAGE.WON });
    } else if (Player === Computer) {
      Dispatch({ type: ACTION.SET_MESSAGE, payload: MESSAGE.DRAW });
    } else {
      Dispatch({ type: ACTION.INCREMENT_COMPUTER_SCORE });
      Dispatch({ type: ACTION.SET_MESSAGE, payload: MESSAGE.LOSE });
    }
  };
  // кнопки
  const ClickReset = () => {
    Dispatch({ type: ACTION.RESET_GAME });
  };

  const ClickSelect = (Player) => {
    const Computer = GetComputerChoice();
    Dispatch({ type: ACTION.SET_PLAYER, payload: Player });
    Dispatch({ type: ACTION.SET_COMPUTER, payload: Computer });
    CheckGameStatus(Player, Computer);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <ThemeToggles />
      <section className="container mx-auto flex flex-col gap-8 items-center text-center">
        <h1
          className=" text-play-text
        text-[#070A52] dark:text-[#BEBFD1] font-bold "
        >
          Rock Paper Scissors
        </h1>
        <section className="flex flex-col gap-4">
          <button
            className=" text-game-button 
            text-[#000000] dark:text-[#FFFFFF] font-bold  cursor-pointer"
            onClick={ClickReset}
          >
            RESET THE SCORE
          </button>
          <section className="flex gap-36">
            <p
              className=" text-game-score  
            text-[#000000] dark:text-[#FFFFFF] font-semibold "
            >
              PLAYER SCORE: {PlayerScore}
            </p>
            <p
              className="text-game-score  
            text-[#000000]  dark:text-[#FFFFFF] font-semibold "
            >
              COMPUTER SCORE: {ComputerScore}
            </p>
          </section>
          <h2
            className=" flex justify-center items-center
          text-[#AF2D2D] h-12 dark:text-[#6881D8] font-bold text-game-message "
          >
            {Message}
          </h2>
        </section>

        <section className="flex gap-14  items-center">
          <img
            className="dark:invert scale-x-[-1] cursor-not-allowed "
            src={IMAGES[PlayerChoice]}
            alt="игрок"
          />
          <p className="text-[#000000] dark:text-[#FFFFFF] font-bold text-game-vs ">
            VS
          </p>
          <img
            className="dark:invert cursor-not-allowed"
            src={IMAGES[ComputerChoice]}
            alt="пк"
          />
        </section>
        <p className="text-[#353535] dark:text-[#FFFFFF] font-medium text-game-text ">
          Choose your move, rock paper or scissors?
        </p>
        <section className="flex gap-3 ">
          <button
            className="  w-gbtn-w h-gbtn-h rounded-2xl text-game-button-player cursor-pointer 
             bg-[#DF2E38] dark:bg-[#2751A3] dark:hover:bg-blue-500 dark:text-white   font-bold text-white hover:bg-red-500"
            onClick={() => ClickSelect("ROCK")}
          >
            ROCK
          </button>
          <button
            className="w-gbtn-w h-gbtn-h rounded-2xl text-game-button-player cursor-pointer
             bg-[#DF2E38] dark:bg-[#2751A3]  dark:hover:bg-blue-500 dark:text-white  font-bold  text-white hover:bg-red-500"
            onClick={() => ClickSelect("PAPER")}
          >
            PAPER
          </button>
          <button
            className="w-gbtn-w h-gbtn-h rounded-2xl text-game-button-player cursor-pointer
            bg-[#DF2E38]  dark:bg-[#2751A3] dark:hover:bg-blue-500 dark:text-white font-bold  text-white hover:bg-red-500"
            onClick={() => ClickSelect("SCISSORS")}
          >
            SCISSORS
          </button>
        </section>
      </section>
    </div>
  );
};
