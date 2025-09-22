// пк рандом
export const GetComputerChoice = () => {
  const ComputerPull = ["PAPER", "ROCK", "SCISSORS"];
  const Random = Math.floor(Math.random() * ComputerPull.length);
  return ComputerPull[Random];
};
