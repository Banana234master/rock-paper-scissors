import React from "react";

import PaperImg from "./assets/Paper.svg";
import RockImg from "./assets/Rock.svg";
import ScissorsImg from "./assets/Scissors.svg";

//логика смена картинок
/* если при нажатие вытаскивается {названия} и она соотвествует названия 
кнопки то меняется картинка у игрока  */
export const Game = () => {
  const playerScour = 0;
  const computerScour = 0;
  const ClickReset = () => {
    console.log("перезапустить игру");
  };

  const ClickSelect = (event) => {
    console.log(event.target.textContent);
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
      <img src={PaperImg} alt="" />
      <h2>VS</h2>
      <button>
        <img src={RockImg} alt="" />
      </button>
      <button onChange={onChangeHandler} onClick={ClickSelect}>
        ROCK
      </button>
      <button onClick={ClickSelect}>PAPER</button>
      <button onClick={ClickSelect}>SCISSORS</button>
    </div>
  );
};
