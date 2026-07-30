import { useCourses } from "../../context/CourseContext";
import type { Course } from "../../types/Course";
import CourseRow from "./CourseRow";

interface CourseTableProps {
  search: string;
  onEdit: (course: Course) => void;
  onDelete: (course: Course) => void;
}

function CourseTable({
  search,
  onEdit,
  onDelete,
}: CourseTableProps) {
  const { courses } = useCourses();

  const filteredCourses = courses.filter((course) => {
    const searchText = search.toLowerCase();

    return (
      course.name.toLowerCase().includes(searchText) ||
      course.type.toLowerCase().includes(searchText) ||
      course.trainer.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-lg">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-800 text-slate-200">
            <tr>
              <th className="px-4 py-4 text-left font-semibold">
                Course ID
              </th>

              <th className="px-4 py-4 text-left font-semibold">
                Course Name
              </th>

              <th className="px-4 py-4 text-left font-semibold">
                Type
              </th>

              <th className="px-4 py-4 text-left font-semibold">
                Duration
              </th>

              <th className="px-4 py-4 text-left font-semibold">
                Fee
              </th>

              <th className="px-4 py-4 text-left font-semibold">
                Trainer
              </th>

              <th className="px-4 py-4 text-left font-semibold">
                Status
              </th>

              <th className="px-4 py-4 text-center font-semibold">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-700">
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <CourseRow
                  key={course.id}
                  course={course}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))
            ) : (
              <tr>
                <td
                  colSpan={8}
                  className="py-10 text-center text-slate-400"
                >
                  No courses found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CourseTable;