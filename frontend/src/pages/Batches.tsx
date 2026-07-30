import { useState } from "react";
import toast from "react-hot-toast";

import DashboardLayout from "../layouts/DashboardLayout";

import BatchTable from "../components/batches/BatchTable";
import AddBatchModal from "../components/batches/AddBatchModal";
import EditBatchModal from "../components/batches/EditBatchModal";
import ConfirmationModal from "../components/common/ConfirmationModal";

import { useBatches } from "../context/BatchContext";
import type { Batch } from "../types/Batch";

function Batches() {
  const { deleteBatch } = useBatches();

  const [search, setSearch] = useState("");

  const [isAddOpen, setIsAddOpen] = useState(false);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedBatch, setSelectedBatch] =
    useState<Batch | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] =
    useState(false);

  const handleEdit = (batch: Batch) => {
    setSelectedBatch(batch);
    setIsEditOpen(true);
  };

  const handleDelete = (batch: Batch) => {
    setSelectedBatch(batch);
    setIsDeleteOpen(true);
  };

  const confirmDelete = () => {
    if (!selectedBatch) return;

    deleteBatch(selectedBatch.id);

    toast.success("Batch deleted successfully.");

    setSelectedBatch(null);
    setIsDeleteOpen(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white">
              Batches
            </h1>

            <p className="mt-2 text-slate-400">
              Manage IELTS batches.
            </p>
          </div>

          <button
            onClick={() => setIsAddOpen(true)}
            className="rounded-xl bg-yellow-500 px-6 py-3 font-semibold text-black hover:bg-yellow-400"
          >
            + Add Batch
          </button>
        </div>

        <input
          type="text"
          placeholder="Search by Batch, Course or Trainer..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-yellow-500"
        />

        <BatchTable
          search={search}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <AddBatchModal
          isOpen={isAddOpen}
          onClose={() => setIsAddOpen(false)}
        />

        <EditBatchModal
          isOpen={isEditOpen}
          onClose={() => {
            setIsEditOpen(false);
            setSelectedBatch(null);
          }}
          batch={selectedBatch}
        />

        <ConfirmationModal
          isOpen={isDeleteOpen}
          title="Delete Batch"
          message={`Are you sure you want to delete "${selectedBatch?.name}"?`}
          onCancel={() => {
            setIsDeleteOpen(false);
            setSelectedBatch(null);
          }}
          onConfirm={confirmDelete}
        />
      </div>
    </DashboardLayout>
  );
}

export default Batches;