import type { FC } from "react";
import { Route, Routes } from "react-router";
import Main from "./pages/Main";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import Project from "./pages/Project";
import NotFound from "./pages/NotFound";

import "./App.css";

const App: FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/dashboard" element={<Main />} />
      <Route path="/project/:projectId" element={<Project />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
