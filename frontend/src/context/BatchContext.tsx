import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import type { Batch } from "../types/Batch";

interface BatchContextType {
  batches: Batch[];
  addBatch: (
    batch: Omit<Batch, "id" | "status" | "enrolled">
  ) => void;
  updateBatch: (batch: Batch) => void;
  deleteBatch: (id: string) => void;
}

const BatchContext = createContext<BatchContextType | undefined>(
  undefined
);

export function BatchProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [batches, setBatches] = useState<Batch[]>([
    {
      id: "BT001",
      name: "IELTS Academic Morning",
      course: "IELTS Academic",
      trainer: "Rahul Sharma",
      startDate: "2026-08-01",
      endDate: "2026-10-01",
      timing: "08:00 AM - 10:00 AM",
      capacity: 25,
      enrolled: 18,
      mode: "Offline",
      status: "Active",
    },
    {
      id: "BT002",
      name: "IELTS General Evening",
      course: "IELTS General",
      trainer: "Priya Verma",
      startDate: "2026-08-05",
      endDate: "2026-10-05",
      timing: "06:00 PM - 08:00 PM",
      capacity: 20,
      enrolled: 14,
      mode: "Online",
      status: "Active",
    },
  ]);

  const addBatch = (
    batch: Omit<Batch, "id" | "status" | "enrolled">
  ) => {
    const newBatch: Batch = {
      ...batch,
      id: `BT${Date.now()}`,
      enrolled: 0,
      status: "Active",
    };

    setBatches((prev) => [...prev, newBatch]);
  };

  const updateBatch = (updatedBatch: Batch) => {
    setBatches((prev) =>
      prev.map((batch) =>
        batch.id === updatedBatch.id
          ? updatedBatch
          : batch
      )
    );
  };

  const deleteBatch = (id: string) => {
    setBatches((prev) =>
      prev.filter((batch) => batch.id !== id)
    );
  };

  return (
    <BatchContext.Provider
      value={{
        batches,
        addBatch,
        updateBatch,
        deleteBatch,
      }}
    >
      {children}
    </BatchContext.Provider>
  );
}

export function useBatches() {
  const context = useContext(BatchContext);

  if (!context) {
    throw new Error(
      "useBatches must be used within a BatchProvider"
    );
  }

  return context;
}