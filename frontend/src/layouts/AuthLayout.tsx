import { motion } from "framer-motion";

function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black px-6">
      
      {/* Background Glow 1 */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-yellow-500/10 blur-3xl" />

      {/* Background Glow 2 */}
      <div className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </div>
  );
}

export default AuthLayout;