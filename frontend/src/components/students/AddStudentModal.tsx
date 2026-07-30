import { useState } from "react";
import { useStudents } from "../../context/StudentContext";

interface AddStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function AddStudentModal({
  isOpen,
  onClose,
}: AddStudentModalProps) {
  const { addStudent } = useStudents();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [batch, setBatch] = useState("");

  if (!isOpen) return null;

  const resetForm = () => {
    setName("");
    setMobile("");
    setEmail("");
    setCourse("");
    setBatch("");
  };

  const handleSave = () => {
    if (
      !name.trim() ||
      !mobile.trim() ||
      !email.trim() ||
      !course.trim() ||
      !batch.trim()
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    addStudent({
      name: name.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      course: course.trim(),
      batch: batch.trim(),
    });

    resetForm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-2xl">

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            Add Student
          </h2>

          <button
            type="button"
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="text-2xl text-slate-400 transition hover:text-white"
          >
            ×
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-2">

          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-yellow-500"
          />

          <input
            type="tel"
            placeholder="Mobile Number"
            value={mobile}
            maxLength={10}
            onChange={(e) =>
              setMobile(e.target.value.replace(/\D/g, ""))
            }
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-yellow-500"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-yellow-500"
          />

          <input
            type="text"
            placeholder="Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-yellow-500"
          />

          <input
            type="text"
            placeholder="Batch"
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-yellow-500 md:col-span-2"
          />

        </div>

        <div className="mt-8 flex justify-end gap-3">

          <button
            type="button"
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="rounded-xl bg-slate-700 px-5 py-3 font-medium text-white transition hover:bg-slate-600"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="rounded-xl bg-yellow-500 px-5 py-3 font-semibold text-black transition hover:bg-yellow-400"
          >
            Save Student
          </button>

        </div>

      </div>
    </div>
  );
}

export default AddStudentModal;