import { useState } from "react";
import toast from "react-hot-toast";

import DashboardLayout from "../layouts/DashboardLayout";

import AddCourseModal from "../components/courses/AddCourseModal";
import EditCourseModal from "../components/courses/EditCourseModal";
import ConfirmationModal from "../components/common/ConfirmationModal";
import CourseTable from "../components/courses/CourseTable";

import { useCourses } from "../context/CourseContext";
import type { Course } from "../types/Course";

function Courses() {
  const { deleteCourse } = useCourses();

  const [search, setSearch] = useState("");

  const [isAddOpen, setIsAddOpen] = useState(false);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const handleEdit = (course: Course) => {
    setSelectedCourse(course);
    setIsEditOpen(true);
  };

  const handleDelete = (course: Course) => {
    setSelectedCourse(course);
    setIsDeleteOpen(true);
  };

  const confirmDelete = () => {
    if (!selectedCourse) return;

    deleteCourse(selectedCourse.id);

    toast.success("Course deleted successfully.");

    setSelectedCourse(null);
    setIsDeleteOpen(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white">
              Courses
            </h1>

            <p className="mt-2 text-slate-400">
              Manage all IELTS courses.
            </p>
          </div>

          <button
            onClick={() => setIsAddOpen(true)}
            className="rounded-xl bg-yellow-500 px-6 py-3 font-semibold text-black hover:bg-yellow-400"
          >
            + Add Course
          </button>
        </div>

        <input
          type="text"
          placeholder="Search by Course, Type or Trainer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-yellow-500"
        />

        <CourseTable
          search={search}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <AddCourseModal
          isOpen={isAddOpen}
          onClose={() => setIsAddOpen(false)}
        />

        <EditCourseModal
          isOpen={isEditOpen}
          onClose={() => {
            setIsEditOpen(false);
            setSelectedCourse(null);
          }}
          course={selectedCourse}
        />

        <ConfirmationModal
          isOpen={isDeleteOpen}
          title="Delete Course"
          message={`Are you sure you want to delete "${selectedCourse?.name}"?`}
          onCancel={() => {
            setIsDeleteOpen(false);
            setSelectedCourse(null);
          }}
          onConfirm={confirmDelete}
        />

      </div>
    </DashboardLayout>
  );
}

export default Courses;