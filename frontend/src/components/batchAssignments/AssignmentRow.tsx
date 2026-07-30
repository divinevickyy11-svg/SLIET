import { Pencil, Trash2 } from "lucide-react";
import { BatchAssignment } from "../../types/BatchAssignment";
import { useStudents } from "../../context/StudentContext";
import { useBatches } from "../../context/BatchContext";

interface AssignmentRowProps {
  assignment: BatchAssignment;
  onEdit: (assignment: BatchAssignment) => void;
  onDelete: (assignment: BatchAssignment) => void;
}

export default function AssignmentRow({
  assignment,
  onEdit,
  onDelete,
}: AssignmentRowProps) {
  const { students } = useStudents();
  const { batches } = useBatches();

  const student = students.find(
    (s) => s.id === assignment.studentId
  );

  const batch = batches.find(
    (b) => b.id === assignment.batchId
  );

  return (
    <tr className="border-b border-slate-700 hover:bg-slate-800 transition">
      <td className="px-4 py-3">
        {student?.name || "-"}
      </td>

      <td className="px-4 py-3">
        {batch?.name || "-"}
      </td>

      <td className="px-4 py-3">
        {batch?.course || "-"}
      </td>

      <td className="px-4 py-3">
        {batch?.trainer || "-"}
      </td>

      <td className="px-4 py-3">
        {assignment.assignedDate}
      </td>

      <td className="px-4 py-3">
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            assignment.status === "Active"
              ? "bg-green-500/20 text-green-400"
              : "bg-gray-500/20 text-gray-300"
          }`}
        >
          {assignment.status}
        </span>
      </td>

      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(assignment)}
            className="p-2 rounded bg-blue-600 hover:bg-blue-700 text-white transition"
          >
            <Pencil size={16} />
          </button>

          <button
            onClick={() => onDelete(assignment)}
            className="p-2 rounded bg-red-600 hover:bg-red-700 text-white transition"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
}