import { StrictMode } from "react";

import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { createStore } from "redux";

import { App } from "../components/App";

import "../index.css";

const startState = {
  PlayerChoice: "PAPER",
  ComputerChoice: "ROCK",
  Message: null,
  PlayerScore: 0,
  ComputerScore: 0,
  Theme: "Dark",
};
const reducer = (state = startState, action) => {
  switch (action.type) {
    case "SET_PLAYER":
      return { ...state, PlayerChoice: action.payload };
    case "SET_COMPUTER":
      return { ...state, ComputerChoice: action.payload };
    case "SET_MASSGE":
      return { ...state, Message: action.payload };
    case "INCREMENT_PLAYER_SCORE":
      return { ...state, PlayerScore: state.PlayerScore + 1 };
    case "INCREMENT_COMPUTER_SCORE":
      return { ...state, ComputerScore: state.ComputerScore + 1 };
    case "RESET_GAME":
      return { ...state, PlayerScore: 0, ComputerScore: 0, Message: null };
    case "SET_THEME":
      return { ...state, Theme: action.payload };
    default:
      return state;
  }
};
const Store = createStore(reducer);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={Store}>
        <App />
      </Provider>
    </BrowserRouter>
  </StrictMode>,
);
