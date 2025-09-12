import { useDispatch, useSelector } from "react-redux";

import PaperImg from "./assets/Paper.svg";
import RockImg from "./assets/Rock.svg";
import ScissorsImg from "./assets/Scissors.svg";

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
      dispatch({ type: "SET_MESSAGE", payload: "IT'S DRAW ! 🤝" });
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
    <div>
      <p>Rock Paper Scissors</p>
      <button onClick={ClickReset}>RESET THE SCORE</button>
      <p>PLAYER SCORE:{PlayerScore} </p>
      <p>COMPUTER SCORE: {ComputerScore} </p>
      <h1>{Message}</h1>
      <img src={Images[PlayerChoice]} alt="" />
      <h2>VS</h2>
      <img src={Images[ComputerChoice]} alt="" />
      <button onClick={() => ClickSelect("ROCK")}>ROCK</button>
      <button onClick={() => ClickSelect("PAPER")}>PAPER</button>
      <button onClick={() => ClickSelect("SCISSORS")}>SCISSORS</button>
    </div>
  );
};
