import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/dashboard/StatCard";
import UpcomingTests from "../components/dashboard/UpcomingTests";
import RecentActivity from "../components/dashboard/RecentActivity";

import { useStudents } from "../context/StudentContext";
import { useTrainers } from "../context/TrainerContext";
import { useCourses } from "../context/CourseContext";

import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaClipboardList,
  FaBook,
} from "react-icons/fa";

function Dashboard() {
  const { students } = useStudents();
  const { trainers } = useTrainers();
  const { courses } = useCourses();

  return (
    <DashboardLayout>
      <div>
        <h1 className="mb-2 text-4xl font-bold text-white">
          Welcome Back 👋
        </h1>

        <p className="mb-8 text-slate-400">
          Here's an overview of your IELTS Management System.
        </p>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Students"
            value={students.length.toString()}
            icon={<FaUserGraduate />}
          />

          <StatCard
            title="Trainers"
            value={trainers.length.toString()}
            icon={<FaChalkboardTeacher />}
          />

          <StatCard
            title="Active Tests"
            value="0"
            icon={<FaClipboardList />}
          />

          <StatCard
            title="Courses"
            value={courses.length.toString()}
            icon={<FaBook />}
          />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <UpcomingTests />
          <RecentActivity />
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;