import type { Student } from "../../types/Student";

interface StudentRowProps {
  student: Student;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

function StudentRow({
  student,
  onEdit,
  onDelete,
}: StudentRowProps) {
  return (
    <tr className="border-b border-slate-700 transition hover:bg-slate-800/50">
      <td className="px-4 py-4 font-medium text-slate-300">
        {student.id}
      </td>

      <td className="px-4 py-4 font-semibold text-white">
        {student.name}
      </td>

      <td className="px-4 py-4 text-slate-300">
        {student.mobile}
      </td>

      <td className="px-4 py-4 text-slate-300">
        {student.email}
      </td>

      <td className="px-4 py-4 text-slate-300">
        {student.course}
      </td>

      <td className="px-4 py-4 text-slate-300">
        {student.batch}
      </td>

      <td className="px-4 py-4">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
            student.status === "Active"
              ? "bg-green-500/20 text-green-400"
              : "bg-red-500/20 text-red-400"
          }`}
        >
          {student.status}
        </span>
      </td>

      <td className="px-4 py-4">
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(student)}
            className="rounded-lg bg-yellow-500 px-3 py-2 text-sm font-semibold text-black transition hover:bg-yellow-400"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete(student)}
            className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-500"
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
}

export default StudentRow;