import type { Student } from "../../types/Student";

import { useStudents } from "../../context/StudentContext";
import StudentRow from "./StudentRow";

interface StudentTableProps {
  search: string;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
}

function StudentTable({
  search,
  onEdit,
  onDelete,
}: StudentTableProps) {
  const { students } = useStudents();

  const filteredStudents = students.filter((student) => {
    const searchText = search.toLowerCase();

    return (
      student.name.toLowerCase().includes(searchText) ||
      student.mobile.includes(searchText) ||
      student.email.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-lg">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-800 text-slate-200">
            <tr>
              <th className="px-4 py-4 text-left font-semibold">
                Student ID
              </th>

              <th className="px-4 py-4 text-left font-semibold">
                Name
              </th>

              <th className="px-4 py-4 text-left font-semibold">
                Mobile
              </th>

              <th className="px-4 py-4 text-left font-semibold">
                Email
              </th>

              <th className="px-4 py-4 text-left font-semibold">
                Course
              </th>

              <th className="px-4 py-4 text-left font-semibold">
                Batch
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
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <StudentRow
                  key={student.id}
                  student={student}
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
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentTable;