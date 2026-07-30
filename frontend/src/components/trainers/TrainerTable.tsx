import { useTrainers } from "../../context/TrainerContext";
import type { Trainer } from "../../types/Trainer";
import TrainerRow from "./TrainerRow";

interface TrainerTableProps {
  search: string;
  onEdit: (trainer: Trainer) => void;
  onDelete: (trainer: Trainer) => void;
}

function TrainerTable({
  search,
  onEdit,
  onDelete,
}: TrainerTableProps) {
  const { trainers } = useTrainers();

  const filteredTrainers = trainers.filter((trainer) => {
    const searchText = search.toLowerCase();

    return (
      trainer.name.toLowerCase().includes(searchText) ||
      trainer.mobile.includes(searchText) ||
      trainer.email.toLowerCase().includes(searchText) ||
      trainer.subject.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-lg">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-800 text-slate-200">
            <tr>
              <th className="px-4 py-4 text-left font-semibold">
                Trainer ID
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
                Subject
              </th>
              <th className="px-4 py-4 text-left font-semibold">
                Experience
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
            {filteredTrainers.length > 0 ? (
              filteredTrainers.map((trainer) => (
                <TrainerRow
                  key={trainer.id}
                  trainer={trainer}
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
                  No trainers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TrainerTable;