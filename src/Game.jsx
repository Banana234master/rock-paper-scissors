import React, { useState } from "react";

import PaperImg from "./assets/Paper.svg";
import RockImg from "./assets/Rock.svg";
import ScissorsImg from "./assets/Scissors.svg";

export const Game = () => {
  const Images = {
    PAPER: PaperImg,
    ROCK: RockImg,
    SCISSORS: ScissorsImg,
  };
  const [PlayerChoice, SetPlayerChoice] = useState("PAPER");
  const [ComputerChoice, SetComputerChoice] = useState("ROCK");

  const playerScour = 0;
  const computerScour = 0;
  const GetComputerChoise = () => {
    const ComputerPull = ["PAPER", "ROCK", "SCISSORS"];
    const Random = Math.floor(Math.random() * ComputerPull.length);
    if (Random === 0) return "PAPER";
    if (Random === 1) return "ROCK";
    return "SCISSORS";
  };

  const ClickReset = () => {
    console.log("перезапустить игру");
  };
  const ClickSelect = (event) => {
    SetPlayerChoice(event.target.textContent);
    SetComputerChoice(GetComputerChoise());
  };

  return (
    <div>
      <p>Rock Paper Scissors</p>
      <button onClick={ClickReset}>RESET THE SCORE</button>
      <p>PLAYER SCORE:{playerScour} </p>
      <p>COMPUTER SCORE: {computerScour} </p>
      <h1>YOU WON ! 🎉</h1>
      <img src={Images[PlayerChoice]} alt="" />
      <h2>VS</h2>
      <img src={Images[ComputerChoice]} alt="" />
      <button onClick={ClickSelect}>ROCK</button>
      <button onClick={ClickSelect}>PAPER</button>
      <button onClick={ClickSelect}>SCISSORS</button>
    </div>
  );
};
