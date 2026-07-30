function UpcomingTests() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="mb-6 text-2xl font-bold">
        Upcoming IELTS Tests
      </h2>

      <div className="space-y-4">
        <div className="rounded-xl bg-slate-800 p-4">
          <h3 className="font-semibold">
            IELTS Academic
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            12 August • 10:00 AM
          </p>
        </div>

        <div className="rounded-xl bg-slate-800 p-4">
          <h3 className="font-semibold">
            IELTS General
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            18 August • 09:00 AM
          </p>
        </div>
      </div>
    </div>
  );
}

export default UpcomingTests;