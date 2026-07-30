import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  icon: ReactNode;
}

function StatCard({
  title,
  value,
  icon,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-yellow-500/40 hover:shadow-yellow-500/10">

      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-500 text-2xl text-black">
        {icon}
      </div>

      <h2 className="text-3xl font-bold text-white">
        {value}
      </h2>

      <p className="mt-2 text-slate-400">
        {title}
      </p>

    </div>
  );
}

export default StatCard;