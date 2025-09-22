import { CHOICE, THEME } from "../Game/constants/game";

const startState = {
  PlayerChoice: CHOICE.PAPER,
  ComputerChoice: CHOICE.ROCK,
  Message: null,
  PlayerScore: 0,
  ComputerScore: 0,
  Theme: THEME.DARK,
};
export const Reducer = (state = startState, action) => {
  switch (action.type) {
    case "SET_PLAYER":
      return { ...state, PlayerChoice: action.payload };
    case "SET_COMPUTER":
      return { ...state, ComputerChoice: action.payload };
    case "SET_MESSAGE  ":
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
