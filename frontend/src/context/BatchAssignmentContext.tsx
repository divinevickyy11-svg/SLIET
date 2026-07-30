import React, { createContext, useContext, useState, ReactNode } from "react";
import { BatchAssignment } from "../types/BatchAssignment";

interface BatchAssignmentContextType {
  assignments: BatchAssignment[];
  addAssignment: (
    assignment: Omit<BatchAssignment, "id">
  ) => { success: boolean; message: string };
  updateAssignment: (assignment: BatchAssignment) => void;
  deleteAssignment: (id: string) => void;
}

const BatchAssignmentContext = createContext<
  BatchAssignmentContextType | undefined
>(undefined);

export const BatchAssignmentProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [assignments, setAssignments] = useState<BatchAssignment[]>([
    {
      id: "BA001",
      studentId: "ST001",
      batchId: "BT001",
      assignedDate: "2026-07-30",
      status: "Active",
    },
    {
      id: "BA002",
      studentId: "ST002",
      batchId: "BT002",
      assignedDate: "2026-07-29",
      status: "Active",
    },
  ]);

  const addAssignment = (
    assignment: Omit<BatchAssignment, "id">
  ): { success: boolean; message: string } => {
    const alreadyAssigned = assignments.some(
      (a) =>
        a.studentId === assignment.studentId &&
        a.batchId === assignment.batchId &&
        a.status === "Active"
    );

    if (alreadyAssigned) {
      return {
        success: false,
        message: "This student is already assigned to this batch.",
      };
    }

    const newAssignment: BatchAssignment = {
      ...assignment,
      id: `BA${Date.now()}`,
    };

    setAssignments((prev) => [...prev, newAssignment]);

    return {
      success: true,
      message: "Student assigned successfully.",
    };
  };

  const updateAssignment = (updatedAssignment: BatchAssignment) => {
    setAssignments((prev) =>
      prev.map((assignment) =>
        assignment.id === updatedAssignment.id
          ? updatedAssignment
          : assignment
      )
    );
  };

  const deleteAssignment = (id: string) => {
    setAssignments((prev) =>
      prev.filter((assignment) => assignment.id !== id)
    );
  };

  return (
    <BatchAssignmentContext.Provider
      value={{
        assignments,
        addAssignment,
        updateAssignment,
        deleteAssignment,
      }}
    >
      {children}
    </BatchAssignmentContext.Provider>
  );
};

export const useBatchAssignments = () => {
  const context = useContext(BatchAssignmentContext);

  if (!context) {
    throw new Error(
      "useBatchAssignments must be used within a BatchAssignmentProvider"
    );
  }

  return context;
};