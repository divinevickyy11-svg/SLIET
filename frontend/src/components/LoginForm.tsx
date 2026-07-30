import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { login } from "../services/auth.service";

function LoginForm() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleLogin() {
    setLoading(true);

    try {
      await login(email, password);

      alert("Login Successful ✅");

      navigate("/dashboard");
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md rounded-3xl border border-yellow-500/20 bg-slate-900/80 p-10 shadow-2xl backdrop-blur-lg"
    >
      <h1 className="mb-2 text-center text-4xl font-bold text-white">
        SLIET
      </h1>

      <p className="mb-8 text-center text-gray-400">
        IELTS Management System
      </p>

      {/* Email */}

      <label className="mb-2 block text-sm font-medium text-gray-300">
        Email Address
      </label>

      <div className="relative mb-5">
        <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400" />

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-12 pr-4 text-white outline-none transition focus:border-yellow-400"
        />
      </div>

      {/* Password */}

      <label className="mb-2 block text-sm font-medium text-gray-300">
        Password
      </label>

      <div className="relative mb-4">
        <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-yellow-400" />

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl border border-slate-700 bg-slate-800 py-3 pl-12 pr-12 text-white outline-none transition focus:border-yellow-400"
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-yellow-400"
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </button>
      </div>

      {/* Remember Me */}

      <div className="mb-8 flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-gray-300">
          <input
            type="checkbox"
            className="accent-yellow-500"
          />
          Remember Me
        </label>

        <button
          type="button"
          className="text-yellow-400 hover:text-yellow-300"
        >
          Forgot Password?
        </button>
      </div>

      {/* Login Button */}

      <button
        onClick={handleLogin}
        disabled={loading}
        className="w-full rounded-xl bg-yellow-500 py-3 text-lg font-bold text-black transition hover:bg-yellow-400 disabled:cursor-not-allowed disabled:bg-gray-500"
      >
        {loading ? "Signing In..." : "Sign In"}
      </button>
    </motion.div>
  );
}

export default LoginForm;