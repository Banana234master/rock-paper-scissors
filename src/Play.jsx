import React, { useState } from "react";

import { Game } from "./Game";
import Night from "./assets/Night.svg";
import Sun from "./assets/Sun.svg";

export const Play = () => {
  const [Img, Setimg] = useState(true);
  const ClickImg = (event) => {
    console.log(event.target.value, "нажать смена темы");
  };
  const ClickHandler = (event) => {
    console.log(event.target.value, "запустить");
  };
  return (
    <div>
      <img src={Sun} alt="" />
      <button onClick={ClickHandler}>Play</button>
      <p>Rock Paper Scissors The game</p>
      <Game />
    </div>
  );
};
