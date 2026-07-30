import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { BatchAssignment } from "../../types/BatchAssignment";
import { useBatchAssignments } from "../../context/BatchAssignmentContext";
import { useStudents } from "../../context/StudentContext";
import { useBatches } from "../../context/BatchContext";

interface EditAssignmentModalProps {
  isOpen: boolean;
  assignment: BatchAssignment | null;
  onClose: () => void;
}

export default function EditAssignmentModal({
  isOpen,
  assignment,
  onClose,
}: EditAssignmentModalProps) {
  const { students } = useStudents();
  const { batches } = useBatches();

  const { assignments, updateAssignment } = useBatchAssignments();

  const [studentId, setStudentId] = useState("");
  const [batchId, setBatchId] = useState("");
  const [assignedDate, setAssignedDate] = useState("");
  const [status, setStatus] = useState<"Active" | "Completed">("Active");

  useEffect(() => {
    if (assignment) {
      setStudentId(assignment.studentId);
      setBatchId(assignment.batchId);
      setAssignedDate(assignment.assignedDate);
      setStatus(assignment.status);
    }
  }, [assignment]);

  if (!isOpen || !assignment) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!studentId || !batchId || !assignedDate) {
      toast.error("Please fill all fields.");
      return;
    }

    const duplicate = assignments.some(
      (a) =>
        a.id !== assignment.id &&
        a.studentId === studentId &&
        a.batchId === batchId &&
        a.status === "Active"
    );

    if (duplicate) {
      toast.error("This student is already assigned to this batch.");
      return;
    }

    updateAssignment({
      id: assignment.id,
      studentId,
      batchId,
      assignedDate,
      status,
    });

    toast.success("Assignment updated successfully.");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <div className="bg-slate-900 border border-slate-700 rounded-xl w-full max-w-lg p-6">

        <h2 className="text-2xl font-bold text-white mb-6">
          Edit Assignment
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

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

              {batches.map((batch) => (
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

          {/* Status */}

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Status
            </label>

            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value as "Active" | "Completed")
              }
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white"
            >
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
            </select>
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
              Update Assignment
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}