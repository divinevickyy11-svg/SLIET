import { useBatches } from "../../context/BatchContext";
import type { Batch } from "../../types/Batch";
import BatchRow from "./BatchRow";

interface BatchTableProps {
  search: string;
  onEdit: (batch: Batch) => void;
  onDelete: (batch: Batch) => void;
}

function BatchTable({
  search,
  onEdit,
  onDelete,
}: BatchTableProps) {
  const { batches } = useBatches();

  const filteredBatches = batches.filter((batch) => {
    const value = search.toLowerCase();

    return (
      batch.name.toLowerCase().includes(value) ||
      batch.course.toLowerCase().includes(value) ||
      batch.trainer.toLowerCase().includes(value) ||
      batch.mode.toLowerCase().includes(value) ||
      batch.status.toLowerCase().includes(value)
    );
  });

  return (
    <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-lg">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-800 text-slate-200">
            <tr>
              <th className="px-4 py-4 text-left font-semibold">
                Batch Name
              </th>

              <th className="px-4 py-4 text-left font-semibold">
                Course
              </th>

              <th className="px-4 py-4 text-left font-semibold">
                Trainer
              </th>

              <th className="px-4 py-4 text-left font-semibold">
                Timing
              </th>

              <th className="px-4 py-4 text-center font-semibold">
                Capacity
              </th>

              <th className="px-4 py-4 text-center font-semibold">
                Enrolled
              </th>

              <th className="px-4 py-4 text-center font-semibold">
                Mode
              </th>

              <th className="px-4 py-4 text-center font-semibold">
                Status
              </th>

              <th className="px-4 py-4 text-center font-semibold">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-700">
            {filteredBatches.length > 0 ? (
              filteredBatches.map((batch) => (
                <BatchRow
                  key={batch.id}
                  batch={batch}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))
            ) : (
              <tr>
                <td
                  colSpan={9}
                  className="py-10 text-center text-slate-400"
                >
                  No batches found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BatchTable;