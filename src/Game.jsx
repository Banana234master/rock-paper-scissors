import React, { useState } from "react";

import PaperImg from "./assets/Paper.svg";
import RockImg from "./assets/Rock.svg";
import ScissorsImg from "./assets/Scissors.svg";

/* правила
ножницы сильнее бумаги
бумага сильнее камня
камень сильнее ножниц */
export const Game = () => {
  const Images = {
    PAPER: PaperImg,
    ROCK: RockImg,
    SCISSORS: ScissorsImg,
  };
  const [PlayerChoice, SetPlayerChoice] = useState("PAPER");
  const [ComputerChoice, SetComputerChoice] = useState("ROCK");
  const [Message, SetMessage] = useState(null);
  const [PlayerScour, SetPlayerScour] = useState(0);
  const [ComputerScour, SetComputerScour] = useState(0);
  const GetComputerChoise = () => {
    const ComputerPull = ["PAPER", "ROCK", "SCISSORS"];
    const Random = Math.floor(Math.random() * ComputerPull.length);
    if (Random === 0) return "PAPER";
    if (Random === 1) return "ROCK";
    return "SCISSORS";
  };
  const CheckGameStatus = () => {
    if (
      (PlayerChoice === "PAPER" && ComputerChoice === "ROCK") ||
      (PlayerChoice === "SCISSORS" && ComputerChoice === "PAPER") ||
      (PlayerChoice === "ROCK" && ComputerChoice === "SCISSORS")
    ) {
      SetPlayerScour((scour) => scour + 1);
      return SetMessage("YOU WON ! 🎉");
    } else if (PlayerChoice === ComputerChoice) {
      return SetMessage("IT'S DRAW ! 🤝");
    } else {
      SetComputerScour((scour) => scour + 1);
      return SetMessage("YOU LOSE ! 😥");
    }
  };
  const ClickReset = () => {
    SetPlayerScour(0);
    SetComputerScour(0);
    SetMessage(null);
  };
  const ClickSelect = (event) => {
    SetPlayerChoice(event.target.textContent);
    SetComputerChoice(GetComputerChoise());
    CheckGameStatus();
  };

  return (
    <div>
      <p>Rock Paper Scissors</p>
      <button onClick={ClickReset}>RESET THE SCORE</button>
      <p>PLAYER SCORE:{PlayerScour} </p>
      <p>COMPUTER SCORE: {ComputerScour} </p>
      <h1>{Message}</h1>
      <img src={Images[PlayerChoice]} alt="" />
      <h2>VS</h2>
      <img src={Images[ComputerChoice]} alt="" />
      <button onClick={ClickSelect}>ROCK</button>
      <button onClick={ClickSelect}>PAPER</button>
      <button onClick={ClickSelect}>SCISSORS</button>
    </div>
  );
};
