import type { Course } from "../../types/Course";

interface CourseRowProps {
  course: Course;
  onEdit: (course: Course) => void;
  onDelete: (course: Course) => void;
}

function CourseRow({
  course,
  onEdit,
  onDelete,
}: CourseRowProps) {
  return (
    <tr className="border-b border-slate-700 transition hover:bg-slate-800/50">
      <td className="px-4 py-4 font-medium text-slate-300">
        {course.id}
      </td>

      <td className="px-4 py-4 font-semibold text-white">
        {course.name}
      </td>

      <td className="px-4 py-4">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
            course.type === "IELTS Academic"
              ? "bg-blue-500/20 text-blue-400"
              : "bg-purple-500/20 text-purple-400"
          }`}
        >
          {course.type}
        </span>
      </td>

      <td className="px-4 py-4 text-slate-300">
        {course.duration}
      </td>

      <td className="px-4 py-4 font-semibold text-yellow-400">
        ₹{course.fee.toLocaleString("en-IN")}
      </td>

      <td className="px-4 py-4 text-slate-300">
        {course.trainer}
      </td>

      <td className="px-4 py-4">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
            course.status === "Active"
              ? "bg-green-500/20 text-green-400"
              : "bg-red-500/20 text-red-400"
          }`}
        >
          {course.status}
        </span>
      </td>

      <td className="px-4 py-4">
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(course)}
            className="rounded-lg bg-yellow-500 px-3 py-2 text-sm font-semibold text-black transition hover:bg-yellow-400"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete(course)}
            className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-500"
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
}

export default CourseRow;