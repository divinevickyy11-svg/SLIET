function RecentActivity() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="mb-6 text-2xl font-bold">
        Recent Activity
      </h2>

      <ul className="space-y-4 text-slate-300">
        <li>✅ New student registered.</li>

        <li>📄 Mock Test uploaded.</li>

        <li>🎯 Speaking scores updated.</li>

        <li>📢 New notice published.</li>
      </ul>
    </div>
  );
}

export default RecentActivity;