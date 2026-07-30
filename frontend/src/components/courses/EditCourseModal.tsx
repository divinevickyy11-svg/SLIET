import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useCourses } from "../../context/CourseContext";
import { useTrainers } from "../../context/TrainerContext";
import type { Course } from "../../types/Course";

interface EditCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: Course | null;
}

function EditCourseModal({
  isOpen,
  onClose,
  course,
}: EditCourseModalProps) {
  const { updateCourse } = useCourses();
  const { trainers } = useTrainers();

  const [name, setName] = useState("");
  const [type, setType] = useState<
    "IELTS Academic" | "IELTS General"
  >("IELTS Academic");
  const [duration, setDuration] = useState("");
  const [fee, setFee] = useState("");
  const [trainer, setTrainer] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"Active" | "Inactive">("Active");

  useEffect(() => {
    if (course) {
      setName(course.name);
      setType(course.type);
      setDuration(course.duration);
      setFee(course.fee.toString());
      setTrainer(course.trainer);
      setDescription(course.description);
      setStatus(course.status);
    }
  }, [course]);

  if (!isOpen || !course) return null;

  const handleUpdate = () => {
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

    updateCourse({
      ...course,
      name: name.trim(),
      type,
      duration: duration.trim(),
      fee: Number(fee),
      trainer,
      description: description.trim(),
      status,
    });

    toast.success("Course updated successfully.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-3xl rounded-2xl border border-slate-700 bg-slate-900 p-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            Edit Course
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
            placeholder="Course Name"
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
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          >
            <option>IELTS Academic</option>
            <option>IELTS General</option>
          </select>

          <input
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="Duration"
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          />

          <input
            type="number"
            value={fee}
            onChange={(e) => setFee(e.target.value)}
            placeholder="Fee"
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          />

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
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value as "Active" | "Inactive"
              )
            }
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white"
          >
            <option>Active</option>
            <option>Inactive</option>
          </select>

          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white md:col-span-2"
          />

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
            Update Course
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditCourseModal;