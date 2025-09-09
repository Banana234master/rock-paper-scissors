import React, { useState } from "react";

import PaperImg from "./assets/Paper.svg";
import RockImg from "./assets/Rock.svg";
import ScissorsImg from "./assets/Scissors.svg";

//логика смена картинок
/* если при нажатие вытаскивается {названия} и она соотвествует названия 
кнопки то меняется картинка  */
export const Game = () => {
  const Images = {
    PAPER: PaperImg,
    ROCK: RockImg,
    SCISSORS: ScissorsImg,
  };
  const [PlayerChoice, SetPlayerChoice] = useState("PAPER");
  const playerScour = 0;
  const computerScour = 0;
  console.log(PlayerChoice);
  const ClickReset = () => {
    console.log("перезапустить игру");
  };
  const ClickSelect = (event) => {
    SetPlayerChoice(event.target.textContent);
  };
  const onChangeHandler = () => {
    console.log("нажалась кнопка");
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
      <img src={RockImg} alt="" />
      <button onChange={onChangeHandler} onClick={ClickSelect}>
        ROCK
      </button>
      <button onClick={ClickSelect}>PAPER</button>
      <button onClick={ClickSelect}>SCISSORS</button>
    </div>
  );
};
