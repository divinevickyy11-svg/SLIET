import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import type { Trainer } from "../types/Trainer";

interface TrainerContextType {
  trainers: Trainer[];

  addTrainer: (
    trainer: Omit<Trainer, "id" | "status">
  ) => void;

  updateTrainer: (trainer: Trainer) => void;

  deleteTrainer: (id: string) => void;
}

const TrainerContext = createContext<TrainerContextType | undefined>(
  undefined
);

interface TrainerProviderProps {
  children: ReactNode;
}

export function TrainerProvider({
  children,
}: TrainerProviderProps) {
  const [trainers, setTrainers] = useState<Trainer[]>([
    {
      id: "TR001",
      name: "Amit Sharma",
      mobile: "9876543210",
      email: "amit@gmail.com",
      subject: "IELTS Speaking",
      experience: "5 Years",
      status: "Active",
    },
    {
      id: "TR002",
      name: "Neha Verma",
      mobile: "9123456780",
      email: "neha@gmail.com",
      subject: "IELTS Writing",
      experience: "3 Years",
      status: "Active",
    },
  ]);

  const addTrainer = (
    trainer: Omit<Trainer, "id" | "status">
  ) => {
    const newTrainer: Trainer = {
      id: `TR${Date.now()}`,
      ...trainer,
      status: "Active",
    };

    setTrainers((prev) => [...prev, newTrainer]);
  };

  const updateTrainer = (updatedTrainer: Trainer) => {
    setTrainers((prev) =>
      prev.map((trainer) =>
        trainer.id === updatedTrainer.id
          ? updatedTrainer
          : trainer
      )
    );
  };

  const deleteTrainer = (id: string) => {
    setTrainers((prev) =>
      prev.filter((trainer) => trainer.id !== id)
    );
  };

  return (
    <TrainerContext.Provider
      value={{
        trainers,
        addTrainer,
        updateTrainer,
        deleteTrainer,
      }}
    >
      {children}
    </TrainerContext.Provider>
  );
}

export function useTrainers() {
  const context = useContext(TrainerContext);

  if (!context) {
    throw new Error(
      "useTrainers must be used within TrainerProvider"
    );
  }

  return context;
}