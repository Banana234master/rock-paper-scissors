import { useDispatch, useSelector } from "react-redux";

import PaperImg from "../../assets/Game/Paper.svg";
import RockImg from "../../assets/Game/Rock.svg";
import ScissorsImg from "../../assets/Game/Scissors.svg";
import { ThemeToggels } from "../func/ThemeToggels";

export const Game = () => {
  const dispatch = useDispatch();
  const { PlayerChoice, ComputerChoice, Message, PlayerScore, ComputerScore } =
    useSelector((state) => state);
  const Images = {
    PAPER: PaperImg,
    ROCK: RockImg,
    SCISSORS: ScissorsImg,
  };
  // пк рандом
  const GetComputerChoise = () => {
    const ComputerPull = ["PAPER", "ROCK", "SCISSORS"];
    const Random = Math.floor(Math.random() * ComputerPull.length);
    if (Random === 0) return "PAPER";
    if (Random === 1) return "ROCK";
    return "SCISSORS";
  };
  // логика победы
  const CheckGameStatus = (player, computer) => {
    if (
      (player === "PAPER" && computer === "ROCK") ||
      (player === "ROCK" && computer === "SCISSORS") ||
      (player === "SCISSORS" && computer === "PAPER")
    ) {
      dispatch({ type: "INCREMENT_PLAYER_SCORE" });
      dispatch({ type: "SET_MASSGE", payload: "YOU WON ! 🎉" });
    } else if (player === computer) {
      dispatch({ type: "SET_MASSGE", payload: "IT'S DRAW ! 🤝" });
    } else {
      dispatch({ type: "INCREMENT_COMPUTER_SCORE" });
      dispatch({ type: "SET_MASSGE", payload: "YOU LOSE ! 😥" });
    }
  };
  // кнопки
  const ClickReset = () => {
    dispatch({ type: "RESET_GAME" });
  };

  const ClickSelect = (Player) => {
    const Computer = GetComputerChoise();
    dispatch({ type: "SET_PLAYER", payload: Player });
    dispatch({ type: "SET_COMPUTER", payload: Computer });
    CheckGameStatus(Player, Computer);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <ThemeToggels />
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
              className=" text-game-scoure  
            text-[#000000] dark:text-[#FFFFFF] font-semibold "
            >
              PLAYER SCORE: {PlayerScore}
            </p>
            <p
              className="text-game-scoure 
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
            src={Images[PlayerChoice]}
            alt="игрок"
          />
          <p className="text-[#000000] dark:text-[#FFFFFF] font-bold text-game-vs ">
            VS
          </p>
          <img
            className="dark:invert cursor-not-allowed"
            src={Images[ComputerChoice]}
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
