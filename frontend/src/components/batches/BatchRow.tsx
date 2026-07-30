import type { Batch } from "../../types/Batch";

interface BatchRowProps {
  batch: Batch;
  onEdit: (batch: Batch) => void;
  onDelete: (batch: Batch) => void;
}

function BatchRow({
  batch,
  onEdit,
  onDelete,
}: BatchRowProps) {
  return (
    <tr className="border-b border-slate-700 transition hover:bg-slate-800/50">
      <td className="px-4 py-4 font-medium text-white">
        {batch.name}
      </td>

      <td className="px-4 py-4 text-slate-300">
        {batch.course}
      </td>

      <td className="px-4 py-4 text-slate-300">
        {batch.trainer}
      </td>

      <td className="px-4 py-4 text-slate-300">
        {batch.timing}
      </td>

      <td className="px-4 py-4 text-center text-slate-300">
        {batch.capacity}
      </td>

      <td className="px-4 py-4 text-center text-slate-300">
        {batch.enrolled}
      </td>

      <td className="px-4 py-4">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
            batch.mode === "Online"
              ? "bg-blue-500/20 text-blue-400"
              : "bg-orange-500/20 text-orange-400"
          }`}
        >
          {batch.mode}
        </span>
      </td>

      <td className="px-4 py-4">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
            batch.status === "Active"
              ? "bg-green-500/20 text-green-400"
              : "bg-red-500/20 text-red-400"
          }`}
        >
          {batch.status}
        </span>
      </td>

      <td className="px-4 py-4">
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(batch)}
            className="rounded-lg bg-yellow-500 px-3 py-2 text-sm font-semibold text-black hover:bg-yellow-400"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete(batch)}
            className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-500"
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
}

export default BatchRow;