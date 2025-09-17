import { Navigate, Route, Routes } from "react-router-dom";

import { Game } from "./Game/Game";
import { Play } from "./Game/Play";

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/Play" />} />
      <Route path="/Play" element={<Play />} />
      <Route path="/Game" element={<Game />} />
    </Routes>
  );
};
