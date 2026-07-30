import { useState, useEffect } from "react";
import toast from "react-hot-toast";

import { useStudents } from "../../context/StudentContext";
import { useBatches } from "../../context/BatchContext";
import { useBatchAssignments } from "../../context/BatchAssignmentContext";

interface AssignStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AssignStudentModal({
  isOpen,
  onClose,
}: AssignStudentModalProps) {
  const { students } = useStudents();
  const { batches } = useBatches();
  const { addAssignment } = useBatchAssignments();

  const today = new Date().toISOString().split("T")[0];

  const [studentId, setStudentId] = useState("");
  const [batchId, setBatchId] = useState("");
  const [assignedDate, setAssignedDate] = useState(today);

  useEffect(() => {
    if (isOpen) {
      setStudentId("");
      setBatchId("");
      setAssignedDate(today);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!studentId || !batchId || !assignedDate) {
      toast.error("Please fill all fields.");
      return;
    }

    const result = addAssignment({
      studentId,
      batchId,
      assignedDate,
      status: "Active",
    });

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success(result.message);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <div className="bg-slate-900 w-full max-w-lg rounded-xl border border-slate-700 p-6">

        <h2 className="text-2xl font-bold text-white mb-6">
          Assign Student
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {/* Student */}

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Student
            </label>

            <select
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white"
            >
              <option value="">Select Student</option>

              {students.map((student) => (
                <option
                  key={student.id}
                  value={student.id}
                >
                  {student.name}
                </option>
              ))}
            </select>
          </div>

          {/* Batch */}

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Batch
            </label>

            <select
              value={batchId}
              onChange={(e) => setBatchId(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white"
            >
              <option value="">Select Batch</option>

              {batches
                .filter((batch) => batch.status === "Active")
                .map((batch) => (
                  <option
                    key={batch.id}
                    value={batch.id}
                  >
                    {batch.name}
                  </option>
                ))}
            </select>
          </div>

          {/* Assigned Date */}

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Assigned Date
            </label>

            <input
              type="date"
              value={assignedDate}
              onChange={(e) => setAssignedDate(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white"
            />
          </div>

          {/* Buttons */}

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-400 text-black font-semibold transition"
            >
              Assign Student
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}