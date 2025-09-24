import { Route, Routes } from "react-router";

import "./App.css";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<div>Main</div>} />
      <Route path="/auth" element={<div>Auth</div>} />
      <Route path="/profile" element={<div>Profile</div>} />
      <Route path="/dashboard" element={<div>Dashboard</div>} />
      <Route path="/project/:projectId" element={<div>Project</div>} />
      <Route path="*" element={<div>404</div>} />
    </Routes>
  );
};

export default App;
