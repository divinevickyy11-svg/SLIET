import { Routes, Route } from "react-router-dom";

import { StudentProvider } from "./context/StudentContext";
import { TrainerProvider } from "./context/TrainerContext";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Trainers from "./pages/Trainers";

function App() {
  return (
    <StudentProvider>
      <TrainerProvider>
        <Routes>
          <Route path="/" element={<Login />} />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/students" element={<Students />} />

          <Route path="/trainers" element={<Trainers />} />
        </Routes>
      </TrainerProvider>
    </StudentProvider>
  );
}

export default App;