function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {/* Header */}
      <header className="flex h-16 items-center justify-between border-b border-slate-700 px-6">
        <h1 className="text-xl font-bold text-yellow-400">
          SLIET
        </h1>

        <button className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold hover:bg-red-700">
          Logout
        </button>
      </header>

      {/* Main Content */}
      <main className="p-6">
        {children}
      </main>
    </div>
  );
}

export default DashboardLayout;