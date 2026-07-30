import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import type { Course } from "../types/Course";

interface CourseContextType {
  courses: Course[];

  addCourse: (
    course: Omit<Course, "id" | "status">
  ) => void;

  updateCourse: (course: Course) => void;

  deleteCourse: (id: string) => void;
}

const CourseContext = createContext<CourseContextType | undefined>(
  undefined
);

interface CourseProviderProps {
  children: ReactNode;
}

export function CourseProvider({
  children,
}: CourseProviderProps) {
  const [courses, setCourses] = useState<Course[]>([
    {
      id: "CR001",
      name: "IELTS Foundation",
      type: "IELTS Academic",
      duration: "3 Months",
      fee: 15000,
      trainer: "Amit Sharma",
      status: "Active",
      description: "Complete IELTS preparation course.",
    },
    {
      id: "CR002",
      name: "IELTS Crash Course",
      type: "IELTS General",
      duration: "45 Days",
      fee: 9000,
      trainer: "Neha Verma",
      status: "Active",
      description: "Fast-track IELTS preparation.",
    },
  ]);

  const addCourse = (
    course: Omit<Course, "id" | "status">
  ) => {
    const newCourse: Course = {
      id: `CR${Date.now()}`,
      ...course,
      status: "Active",
    };

    setCourses((prev) => [...prev, newCourse]);
  };

  const updateCourse = (updatedCourse: Course) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === updatedCourse.id
          ? updatedCourse
          : course
      )
    );
  };

  const deleteCourse = (id: string) => {
    setCourses((prev) =>
      prev.filter((course) => course.id !== id)
    );
  };

  return (
    <CourseContext.Provider
      value={{
        courses,
        addCourse,
        updateCourse,
        deleteCourse,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export function useCourses() {
  const context = useContext(CourseContext);

  if (!context) {
    throw new Error(
      "useCourses must be used within CourseProvider"
    );
  }

  return context;
}