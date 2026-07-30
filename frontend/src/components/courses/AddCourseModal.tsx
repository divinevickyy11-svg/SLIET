import { useState } from "react";
import toast from "react-hot-toast";

import { useCourses } from "../../context/CourseContext";
import { useTrainers } from "../../context/TrainerContext";

interface AddCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function AddCourseModal({
  isOpen,
  onClose,
}: AddCourseModalProps) {
  const { addCourse } = useCourses();
  const { trainers } = useTrainers();

  const [name, setName] = useState("");
  const [type, setType] = useState<
    "IELTS Academic" | "IELTS General"
  >("IELTS Academic");
  const [duration, setDuration] = useState("");
  const [fee, setFee] = useState("");
  const [trainer, setTrainer] = useState("");
  const [description, setDescription] = useState("");

  if (!isOpen) return null;

  const resetForm = () => {
    setName("");
    setType("IELTS Academic");
    setDuration("");
    setFee("");
    setTrainer("");
    setDescription("");
  };

  const handleSave = () => {
    if (
      !name.trim() ||
      !duration.trim() ||
      !fee.trim() ||
      !trainer.trim() ||
      !description.trim()
    ) {
      toast.error("Please fill all fields.");
      return;
    }

    addCourse({
      name: name.trim(),
      type,
      duration: duration.trim(),
      fee: Number(fee),
      trainer,
      description: description.trim(),
    });

    toast.success("Course added successfully.");

    resetForm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-3xl rounded-2xl border border-slate-700 bg-slate-900 p-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            Add Course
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
            type="text"
            placeholder="Course Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-yellow-500"
          />

          <select
            value={type}
            onChange={(e) =>
              setType(
                e.target.value as
                  | "IELTS Academic"
                  | "IELTS General"
              )
            }
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-yellow-500"
          >
            <option>IELTS Academic</option>
            <option>IELTS General</option>
          </select>

          <input
            type="text"
            placeholder="Duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-yellow-500"
          />

          <input
            type="number"
            placeholder="Course Fee"
            value={fee}
            onChange={(e) => setFee(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-yellow-500"
          />

          <select
            value={trainer}
            onChange={(e) => setTrainer(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-yellow-500"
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

          <textarea
            rows={4}
            placeholder="Course Description"
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-yellow-500 md:col-span-2"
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
            Save Course
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddCourseModal;