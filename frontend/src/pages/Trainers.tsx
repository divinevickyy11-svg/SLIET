import { useState } from "react";
import toast from "react-hot-toast";

import type { Trainer } from "../types/Trainer";

import DashboardLayout from "../layouts/DashboardLayout";
import TrainerTable from "../components/trainers/TrainerTable";
import AddTrainerModal from "../components/trainers/AddTrainerModal";
import EditTrainerModal from "../components/trainers/EditTrainerModal";
import ConfirmationModal from "../components/common/ConfirmationModal";

import { useTrainers } from "../context/TrainerContext";

function Trainers() {
  const { deleteTrainer } = useTrainers();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [selectedTrainer, setSelectedTrainer] =
    useState<Trainer | null>(null);

  const [trainerToDelete, setTrainerToDelete] =
    useState<Trainer | null>(null);

  const [search, setSearch] = useState("");

  const handleEdit = (trainer: Trainer) => {
    setSelectedTrainer(trainer);
    setIsEditModalOpen(true);
  };

  const handleDelete = (trainer: Trainer) => {
    setTrainerToDelete(trainer);
  };

  const confirmDelete = () => {
    if (trainerToDelete) {
      deleteTrainer(trainerToDelete.id);

      toast.success("Trainer deleted successfully.");

      setTrainerToDelete(null);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white">
              Trainers
            </h1>

            <p className="mt-2 text-slate-400">
              Manage all trainers.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="rounded-xl bg-yellow-500 px-6 py-3 font-semibold text-black transition hover:bg-yellow-400"
          >
            + Add Trainer
          </button>
        </div>

        {/* Search */}
        <div>
          <input
            type="text"
            placeholder="Search by Name, Mobile, Email or Subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-yellow-500"
          />
        </div>

        {/* Trainer Table */}
        <TrainerTable
          search={search}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {/* Add Trainer */}
        <AddTrainerModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />

        {/* Edit Trainer */}
        <EditTrainerModal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setSelectedTrainer(null);
          }}
          trainer={selectedTrainer}
        />

        {/* Delete Confirmation */}
        <ConfirmationModal
          isOpen={trainerToDelete !== null}
          title="Delete Trainer"
          message={
            trainerToDelete
              ? `Are you sure you want to delete "${trainerToDelete.name}"?`
              : ""
          }
          confirmText="Delete"
          cancelText="Cancel"
          onConfirm={confirmDelete}
          onCancel={() => setTrainerToDelete(null)}
        />
      </div>
    </DashboardLayout>
  );
}

export default Trainers;