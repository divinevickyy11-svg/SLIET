import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { StudentProvider } from "./context/StudentContext";
import { TrainerProvider } from "./context/TrainerContext";
import { CourseProvider } from "./context/CourseContext";
import { BatchProvider } from "./context/BatchContext";
import { BatchAssignmentProvider } from "./context/BatchAssignmentContext";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Trainers from "./pages/Trainers";
import Courses from "./pages/Courses";
import Batches from "./pages/Batches";
import BatchAssignments from "./pages/BatchAssignments";

function App() {
  return (
    <StudentProvider>
      <TrainerProvider>
        <CourseProvider>
          <BatchProvider>
            <BatchAssignmentProvider>
              <Toaster
                position="top-right"
                reverseOrder={false}
                toastOptions={{
                  duration: 3000,
                  style: {
                    background: "#0f172a",
                    color: "#ffffff",
                    border: "1px solid #334155",
                  },
                  success: {
                    iconTheme: {
                      primary: "#eab308",
                      secondary: "#000000",
                    },
                  },
                  error: {
                    iconTheme: {
                      primary: "#ef4444",
                      secondary: "#ffffff",
                    },
                  },
                }}
              />

              <Routes>
                <Route path="/" element={<Login />} />

                <Route
                  path="/dashboard"
                  element={<Dashboard />}
                />

                <Route
                  path="/students"
                  element={<Students />}
                />

                <Route
                  path="/trainers"
                  element={<Trainers />}
                />

                <Route
                  path="/courses"
                  element={<Courses />}
                />

                <Route
                  path="/batches"
                  element={<Batches />}
                />

                <Route
                  path="/batch-assignments"
                  element={<BatchAssignments />}
                />
              </Routes>
            </BatchAssignmentProvider>
          </BatchProvider>
        </CourseProvider>
      </TrainerProvider>
    </StudentProvider>
  );
}

export default App;