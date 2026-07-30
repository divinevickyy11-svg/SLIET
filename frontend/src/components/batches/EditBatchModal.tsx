import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useBatches } from "../../context/BatchContext";
import { useCourses } from "../../context/CourseContext";
import { useTrainers } from "../../context/TrainerContext";
import type { Batch } from "../../types/Batch";

interface EditBatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  batch: Batch | null;
}

function EditBatchModal({
  isOpen,
  onClose,
  batch,
}: EditBatchModalProps) {
  const { updateBatch } = useBatches();
  const { courses } = useCourses();
  const { trainers } = useTrainers();

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [trainer, setTrainer] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [timing, setTiming] = useState("");
  const [capacity, setCapacity] = useState("");
  const [enrolled, setEnrolled] = useState(0);
  const [mode, setMode] = useState<"Online" | "Offline">("Offline");
  const [status, setStatus] = useState<"Active" | "Completed">("Active");

  useEffect(() => {
    if (batch) {
      setName(batch.name);
      setCourse(batch.course);
      setTrainer(batch.trainer);
      setStartDate(batch.startDate);
      setEndDate(batch.endDate);
      setTiming(batch.timing);
      setCapacity(batch.capacity.toString());
      setEnrolled(batch.enrolled);
      setMode(batch.mode);
      setStatus(batch.status);
    }
  }, [batch]);

  if (!isOpen || !batch) return null;

  const handleUpdate = () => {
    if (
      !name.trim() ||
      !course ||
      !trainer ||
      !startDate ||
      !endDate ||
      !timing.trim() ||
      !capacity.trim()
    ) {
      toast.error("Please fill all fields.");
      return;
    }

    updateBatch({
      ...batch,
      name: name.trim(),
      course,
      trainer,
      startDate,
      endDate,
      timing: timing.trim(),
      capacity: Number(capacity),
      enrolled,
      mode,
      status,
    });

    toast.success("Batch updated successfully.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-3xl rounded-2xl border border-slate-700 bg-slate-900 p-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            Edit Batch
          </h2>

          <button
            onClick={onClose}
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
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          />

          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          >
            {courses.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={trainer}
            onChange={(e) => setTrainer(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          >
            {trainers.map((t) => (
              <option key={t.id} value={t.name}>
                {t.name}
              </option>
            ))}
          </select>

          <select
            value={mode}
            onChange={(e) =>
              setMode(e.target.value as "Online" | "Offline")
            }
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          >
            <option>Offline</option>
            <option>Online</option>
          </select>

          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          />

          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          />

          <input
            value={timing}
            onChange={(e) => setTiming(e.target.value)}
            placeholder="Timing"
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          />

          <input
            type="number"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            placeholder="Capacity"
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value as "Active" | "Completed")
            }
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white md:col-span-2"
          >
            <option>Active</option>
            <option>Completed</option>
          </select>

        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-xl bg-slate-700 px-5 py-3 text-white hover:bg-slate-600"
          >
            Cancel
          </button>

          <button
            onClick={handleUpdate}
            className="rounded-xl bg-yellow-500 px-5 py-3 font-semibold text-black hover:bg-yellow-400"
          >
            Update Batch
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditBatchModal;