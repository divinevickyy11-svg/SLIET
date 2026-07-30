import { useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";
import TrainerTable from "../components/trainers/TrainerTable";
import AddTrainerModal from "../components/trainers/AddTrainerModal";

function Trainers() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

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
        <TrainerTable search={search} />

        {/* Add Trainer Modal */}
        <AddTrainerModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
    </DashboardLayout>
  );
}

export default Trainers;