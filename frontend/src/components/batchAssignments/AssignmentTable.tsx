import { BatchAssignment } from "../../types/BatchAssignment";
import { useBatchAssignments } from "../../context/BatchAssignmentContext";
import { useStudents } from "../../context/StudentContext";
import { useBatches } from "../../context/BatchContext";
import AssignmentRow from "./AssignmentRow";

interface AssignmentTableProps {
  searchTerm: string;
  onEdit: (assignment: BatchAssignment) => void;
  onDelete: (assignment: BatchAssignment) => void;
}

export default function AssignmentTable({
  searchTerm,
  onEdit,
  onDelete,
}: AssignmentTableProps) {
  const { assignments } = useBatchAssignments();
  const { students } = useStudents();
  const { batches } = useBatches();

  const filteredAssignments = assignments.filter((assignment) => {
    const student = students.find(
      (s) => s.id === assignment.studentId
    );

    const batch = batches.find(
      (b) => b.id === assignment.batchId
    );

    const query = searchTerm.toLowerCase();

    return (
      student?.name.toLowerCase().includes(query) ||
      batch?.name.toLowerCase().includes(query) ||
      batch?.course.toLowerCase().includes(query) ||
      batch?.trainer.toLowerCase().includes(query) ||
      assignment.status.toLowerCase().includes(query)
    );
  });

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-white">
          <thead className="bg-slate-800">
            <tr>
              <th className="px-4 py-3">Student</th>
              <th className="px-4 py-3">Batch</th>
              <th className="px-4 py-3">Course</th>
              <th className="px-4 py-3">Trainer</th>
              <th className="px-4 py-3">Assigned Date</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredAssignments.length > 0 ? (
              filteredAssignments.map((assignment) => (
                <AssignmentRow
                  key={assignment.id}
                  assignment={assignment}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))
            ) : (
              <tr>
                <td
                  colSpan={7}
                  className="text-center py-8 text-slate-400"
                >
                  No batch assignments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}