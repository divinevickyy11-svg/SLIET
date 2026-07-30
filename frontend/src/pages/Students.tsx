import { useState } from "react";
import toast from "react-hot-toast";

import type { Student } from "../types/Student";

import DashboardLayout from "../layouts/DashboardLayout";
import StudentTable from "../components/students/StudentTable";
import AddStudentModal from "../components/students/AddStudentModal";
import EditStudentModal from "../components/students/EditStudentModal";
import ConfirmationModal from "../components/common/ConfirmationModal";

import { useStudents } from "../context/StudentContext";

function Students() {
  const { deleteStudent } = useStudents();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [selectedStudent, setSelectedStudent] =
    useState<Student | null>(null);

  const [studentToDelete, setStudentToDelete] =
    useState<Student | null>(null);

  const [search, setSearch] = useState("");

  const handleEdit = (student: Student) => {
    setSelectedStudent(student);
    setIsEditModalOpen(true);
  };

  const handleDelete = (student: Student) => {
    setStudentToDelete(student);
  };

  const confirmDelete = () => {
    if (studentToDelete) {
      deleteStudent(studentToDelete.id);

      toast.success("Student deleted successfully.");

      setStudentToDelete(null);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white">
              Students
            </h1>

            <p className="mt-2 text-slate-400">
              Manage all registered students.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="rounded-xl bg-yellow-500 px-6 py-3 font-semibold text-black transition hover:bg-yellow-400"
          >
            + Add Student
          </button>
        </div>

        {/* Search */}
        <div>
          <input
            type="text"
            placeholder="Search by Name, Mobile or Email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-yellow-500"
          />
        </div>

        {/* Student Table */}
        <StudentTable
          search={search}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {/* Add Student */}
        <AddStudentModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />

        {/* Edit Student */}
        <EditStudentModal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setSelectedStudent(null);
          }}
          student={selectedStudent}
        />

        {/* Delete Confirmation */}
        <ConfirmationModal
          isOpen={studentToDelete !== null}
          title="Delete Student"
          message={
            studentToDelete
              ? `Are you sure you want to delete "${studentToDelete.name}"?`
              : ""
          }
          confirmText="Delete"
          cancelText="Cancel"
          onConfirm={confirmDelete}
          onCancel={() => setStudentToDelete(null)}
        />
      </div>
    </DashboardLayout>
  );
}

export default Students;