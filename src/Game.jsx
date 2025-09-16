import { useDispatch, useSelector } from "react-redux";

import { ThemeToggels } from "./ThemeToggels";
import PaperImg from "./assets/Game/Paper.svg";
import RockImg from "./assets/Game/Rock.svg";
import ScissorsImg from "./assets/Game/Scissors.svg";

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
        <p className="text-[#070A52] dark:text-[#BEBFD1] font-bold text-3xl">
          Rock Paper Scissors
        </p>
        <section className="flex flex-col gap-4">
          <button
            className="text-[#000000] dark:text-[#FFFFFF] font-bold text-[20px] "
            onClick={ClickReset}
          >
            RESET THE SCORE
          </button>
          <section className="flex gap-[143px]">
            <p className="text-[#000000] dark:text-[#FFFFFF] font-semibold text-[14px]">
              PLAYER SCORE: {PlayerScore}
            </p>
            <p className="text-[#000000]  dark:text-[#FFFFFF] font-semibold text-[14px]">
              COMPUTER SCORE: {ComputerScore}
            </p>
          </section>
        </section>

        <h1 className="text-[#AF2D2D] dark:text-[#6881D8] font-bold text-[40px]">
          {Message}
        </h1>

        <section className="flex gap-[61px]  items-center">
          <img
            className="dark:invert scale-x-[-1] "
            src={Images[PlayerChoice]}
            alt="игрок"
          />
          <h2 className="text-[#000000] dark:text-[#FFFFFF] font-bold text-[20px]">
            VS
          </h2>
          <img
            className="dark:invert  "
            src={Images[ComputerChoice]}
            alt="пк"
          />
        </section>
        <p className="text-[#353535] dark:text-[#FFFFFF] font-medium text-[14px]  ">
          Choose your move, rock paper or scissors?
        </p>
        <section className="flex gap-[48px] ">
          <button
            className=" bg-[#DF2E38] dark:bg-[#2751A3] dark:hover:bg-blue-500 dark:text-white rounded-[14px] h-[60px] w-[170px] font-bold text-[25px] text-white hover:bg-red-500"
            onClick={() => ClickSelect("ROCK")}
          >
            ROCK
          </button>
          <button
            className=" bg-[#DF2E38] dark:bg-[#2751A3]  dark:hover:bg-blue-500 dark:text-white rounded-[14px] h-[60px] w-[170px] font-bold text-[25px] text-white hover:bg-red-500"
            onClick={() => ClickSelect("PAPER")}
          >
            PAPER
          </button>
          <button
            className="bg-[#DF2E38]  dark:bg-[#2751A3] dark:hover:bg-blue-500 dark:text-white rounded-[14px] h-[60px] w-[170px] font-bold text-[25px] text-white hover:bg-red-500"
            onClick={() => ClickSelect("SCISSORS")}
          >
            SCISSORS
          </button>
        </section>
      </section>
    </div>
  );
};
