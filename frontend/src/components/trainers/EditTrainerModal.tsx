import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import type { Trainer } from "../../types/Trainer";
import { useTrainers } from "../../context/TrainerContext";

interface EditTrainerModalProps {
  isOpen: boolean;
  onClose: () => void;
  trainer: Trainer | null;
}

function EditTrainerModal({
  isOpen,
  onClose,
  trainer,
}: EditTrainerModalProps) {
  const { updateTrainer } = useTrainers();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [experience, setExperience] = useState("");

  useEffect(() => {
    if (trainer) {
      setName(trainer.name);
      setMobile(trainer.mobile);
      setEmail(trainer.email);
      setSubject(trainer.subject);
      setExperience(trainer.experience);
    }
  }, [trainer]);

  if (!isOpen || !trainer) return null;

  const resetForm = () => {
    setName("");
    setMobile("");
    setEmail("");
    setSubject("");
    setExperience("");
  };

  const handleUpdate = () => {
    if (
      !name.trim() ||
      !mobile.trim() ||
      !email.trim() ||
      !subject.trim() ||
      !experience.trim()
    ) {
      toast.error("Please fill all fields.");
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      toast.error("Please enter a valid 10-digit mobile number.");
      return;
    }

    updateTrainer({
      ...trainer,
      name: name.trim(),
      mobile: mobile.trim(),
      email: email.trim(),
      subject: subject.trim(),
      experience: experience.trim(),
    });

    toast.success("Trainer updated successfully.");

    resetForm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-900 p-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">
            Edit Trainer
          </h2>

          <button
            type="button"
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="text-2xl text-slate-400 hover:text-white"
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <input
            type="text"
            placeholder="Trainer Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-yellow-500"
          />

          <input
            type="tel"
            placeholder="Mobile Number"
            value={mobile}
            maxLength={10}
            onChange={(e) =>
              setMobile(e.target.value.replace(/\D/g, ""))
            }
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-yellow-500"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-yellow-500"
          />

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-yellow-500"
          />

          <input
            type="text"
            placeholder="Experience (e.g. 5 Years)"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-yellow-500 md:col-span-2"
          />
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="rounded-xl bg-slate-700 px-5 py-3 text-white hover:bg-slate-600"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleUpdate}
            className="rounded-xl bg-yellow-500 px-5 py-3 font-semibold text-black hover:bg-yellow-400"
          >
            Update Trainer
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditTrainerModal;