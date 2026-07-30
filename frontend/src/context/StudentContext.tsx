import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import type { Student } from "../types/Student";

interface StudentContextType {
  students: Student[];

  addStudent: (
    student: Omit<Student, "id" | "status">
  ) => void;

  updateStudent: (student: Student) => void;

  deleteStudent: (id: string) => void;
}

const StudentContext = createContext<StudentContextType | undefined>(
  undefined
);

interface StudentProviderProps {
  children: ReactNode;
}

export function StudentProvider({
  children,
}: StudentProviderProps) {
  const [students, setStudents] = useState<Student[]>([
    {
      id: "ST001",
      name: "Rahul Sharma",
      mobile: "9876543210",
      email: "rahul@gmail.com",
      course: "IELTS Academic",
      batch: "Morning",
      status: "Active",
    },
    {
      id: "ST002",
      name: "Priya Verma",
      mobile: "9123456780",
      email: "priya@gmail.com",
      course: "IELTS General",
      batch: "Evening",
      status: "Active",
    },
    {
      id: "ST003",
      name: "Aman Gupta",
      mobile: "9988776655",
      email: "aman@gmail.com",
      course: "IELTS Academic",
      batch: "Weekend",
      status: "Inactive",
    },
  ]);

  const addStudent = (
    student: Omit<Student, "id" | "status">
  ) => {
    const newStudent: Student = {
      id: `ST${Date.now()}`,
      ...student,
      status: "Active",
    };

    setStudents((prev) => [...prev, newStudent]);
  };

  const updateStudent = (updatedStudent: Student) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === updatedStudent.id
          ? updatedStudent
          : student
      )
    );
  };

  const deleteStudent = (id: string) => {
    setStudents((prev) =>
      prev.filter((student) => student.id !== id)
    );
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        addStudent,
        updateStudent,
        deleteStudent,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error(
      "useStudents must be used within StudentProvider"
    );
  }

  return context;
}