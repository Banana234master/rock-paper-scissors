import { Navigate, Route, Routes } from "react-router-dom";

import { Game } from "./Game";
import { Play } from "./Play";

export const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/Play" />} />
      <Route path="/Play" element={<Play />} />
      <Route path="/Game" element={<Game />} />
    </Routes>
  );
};
