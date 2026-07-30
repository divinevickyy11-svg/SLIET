import { useState } from "react";
import toast from "react-hot-toast";

import { useBatches } from "../../context/BatchContext";
import { useCourses } from "../../context/CourseContext";
import { useTrainers } from "../../context/TrainerContext";

interface AddBatchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function AddBatchModal({
  isOpen,
  onClose,
}: AddBatchModalProps) {
  const { addBatch } = useBatches();
  const { courses } = useCourses();
  const { trainers } = useTrainers();

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [trainer, setTrainer] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [timing, setTiming] = useState("");
  const [capacity, setCapacity] = useState("");
  const [mode, setMode] = useState<"Online" | "Offline">("Offline");

  if (!isOpen) return null;

  const resetForm = () => {
    setName("");
    setCourse("");
    setTrainer("");
    setStartDate("");
    setEndDate("");
    setTiming("");
    setCapacity("");
    setMode("Offline");
  };

  const handleSave = () => {
    if (
      !name ||
      !course ||
      !trainer ||
      !startDate ||
      !endDate ||
      !timing ||
      !capacity
    ) {
      toast.error("Please fill all fields.");
      return;
    }

    addBatch({
      name,
      course,
      trainer,
      startDate,
      endDate,
      timing,
      capacity: Number(capacity),
      mode,
    });

    toast.success("Batch added successfully.");

    resetForm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-3xl rounded-2xl border border-slate-700 bg-slate-900 p-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            Add Batch
          </h2>

          <button
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="text-2xl text-slate-400 hover:text-white"
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Batch Name"
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-yellow-500"
          />

          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          >
            <option value="">Select Course</option>

            {courses.map((course) => (
              <option
                key={course.id}
                value={course.name}
              >
                {course.name}
              </option>
            ))}
          </select>

          <select
            value={trainer}
            onChange={(e) => setTrainer(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          >
            <option value="">Select Trainer</option>

            {trainers.map((trainer) => (
              <option
                key={trainer.id}
                value={trainer.name}
              >
                {trainer.name}
              </option>
            ))}
          </select>

          <select
            value={mode}
            onChange={(e) =>
              setMode(
                e.target.value as
                  | "Online"
                  | "Offline"
              )
            }
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          >
            <option>Offline</option>
            <option>Online</option>
          </select>

          <input
            type="date"
            value={startDate}
            onChange={(e) =>
              setStartDate(e.target.value)
            }
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          />

          <input
            type="date"
            value={endDate}
            onChange={(e) =>
              setEndDate(e.target.value)
            }
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          />

          <input
            value={timing}
            onChange={(e) => setTiming(e.target.value)}
            placeholder="Timing (e.g. 8 AM - 10 AM)"
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          />

          <input
            type="number"
            value={capacity}
            onChange={(e) =>
              setCapacity(e.target.value)
            }
            placeholder="Capacity"
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          />

        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="rounded-xl bg-slate-700 px-5 py-3 text-white hover:bg-slate-600"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="rounded-xl bg-yellow-500 px-5 py-3 font-semibold text-black hover:bg-yellow-400"
          >
            Save Batch
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddBatchModal;