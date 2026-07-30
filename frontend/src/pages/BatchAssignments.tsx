import { useState } from "react";
import { Plus, Search } from "lucide-react";
import toast from "react-hot-toast";

import DashboardLayout from "../components/layout/DashboardLayout";
import ConfirmationModal from "../components/common/ConfirmationModal";

import { BatchAssignment } from "../types/BatchAssignment";
import { useBatchAssignments } from "../context/BatchAssignmentContext";

import AssignmentTable from "../components/batchAssignments/AssignmentTable";
import AssignStudentModal from "../components/batchAssignments/AssignStudentModal";
import EditAssignmentModal from "../components/batchAssignments/EditAssignmentModal";

export default function BatchAssignments() {
  const { deleteAssignment } = useBatchAssignments();

  const [searchTerm, setSearchTerm] = useState("");

  const [isAddOpen, setIsAddOpen] = useState(false);

  const [selectedAssignment, setSelectedAssignment] =
    useState<BatchAssignment | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const handleDelete = () => {
    if (!selectedAssignment) return;

    deleteAssignment(selectedAssignment.id);

    toast.success("Assignment deleted successfully.");

    setSelectedAssignment(null);
    setIsDeleteOpen(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">

        {/* Header */}

        <div className="flex justify-between items-center">

          <div>
            <h1 className="text-3xl font-bold text-white">
              Batch Assignments
            </h1>

            <p className="text-slate-400 mt-1">
              Assign students to batches.
            </p>
          </div>

          <button
            onClick={() => setIsAddOpen(true)}
            className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-5 py-3 rounded-lg transition"
          >
            <Plus size={18} />
            Assign Student
          </button>

        </div>

        {/* Search */}

        <div className="relative">

          <Search
            size={18}
            className="absolute left-4 top-3.5 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search assignments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-11 pr-4 py-3 text-white placeholder:text-slate-400 focus:outline-none focus:border-yellow-500"
          />

        </div>

        {/* Table */}

        <AssignmentTable
          searchTerm={searchTerm}
          onEdit={(assignment) =>
            setSelectedAssignment(assignment)
          }
          onDelete={(assignment) => {
            setSelectedAssignment(assignment);
            setIsDeleteOpen(true);
          }}
        />

      </div>

      <AssignStudentModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
      />

      <EditAssignmentModal
        isOpen={selectedAssignment !== null}
        assignment={selectedAssignment}
        onClose={() => setSelectedAssignment(null)}
      />

      <ConfirmationModal
        isOpen={isDeleteOpen}
        title="Delete Assignment"
        message="Are you sure you want to delete this assignment?"
        onConfirm={handleDelete}
        onCancel={() => {
          setIsDeleteOpen(false);
          setSelectedAssignment(null);
        }}
      />
    </DashboardLayout>
  );
}