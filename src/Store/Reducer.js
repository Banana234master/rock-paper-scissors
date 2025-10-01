import { ACTION, CHOICE, THEME } from "../components/Game/constants/game";

const startState = {
  playerChoice: CHOICE.PAPER,
  computerChoice: CHOICE.ROCK,
  message: null,
  playerScore: 0,
  computerScore: 0,
  theme: THEME.DARK,
};
export const reducer = (state = startState, action) => {
  switch (action.type) {
    case ACTION.SET_PLAYER:
      return { ...state, playerChoice: action.payload };
    case ACTION.SET_COMPUTER:
      return { ...state, computerChoice: action.payload };
    case ACTION.SET_MESSAGE:
      return { ...state, message: action.payload };
    case ACTION.INCREMENT_PLAYER_SCORE:
      return { ...state, playerScore: state.playerScore + 1 };
    case ACTION.INCREMENT_COMPUTER_SCORE:
      return { ...state, computerScore: state.computerScore + 1 };
    case ACTION.RESET_GAME:
      return { ...state, playerScore: 0, computerScore: 0, message: null };
    case ACTION.SET_THEME:
      return { ...state, theme: action.payload };
    default:
      return state;
  }
};
