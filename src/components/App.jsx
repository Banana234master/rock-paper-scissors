import { Navigate, Route, Routes } from "react-router-dom";

import { Game } from "./Game/Game";
import { Play } from "./Game/Play";

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/play" />} />
      <Route path="/play" element={<Play />} />
      <Route path="/game" element={<Game />} />
    </Routes>
  );
};
