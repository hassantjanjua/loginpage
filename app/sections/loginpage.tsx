"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !email || !password) {
      alert("Please fill all fields!");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("OTP sent to your email 📧");
        router.push(`/otp?email=${encodeURIComponent(email)}`);
      } else {
        alert(data.error || "Login failed");
      }
    } catch (err) {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#05060a] text-white overflow-hidden px-4">

      {/* 🌌 Background Blobs */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute w-[400px] h-[400px] bg-purple-600 blur-[160px] opacity-20 rounded-full top-[-120px] left-[-120px]"
      />

      <motion.div
        animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute w-[350px] h-[350px] bg-purple-600 blur-[160px] opacity-15 rounded-full bottom-[-120px] right-[-120px]"
      />

      {/* CARD */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 80 }}
        className="flex flex-col md:flex-row w-full max-w-[950px] rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl"
      >

        {/* LEFT (UPDATED COLOR MATCH) */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-10 bg-gradient-to-br from-purple-600 to-purple-700">

          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold mb-3"
          >
            Welcome Back
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm text-center text-white/80 max-w-xs"
          >
            Login to continue your journey with your dashboard CMS 🚀
          </motion.p>
        </div>

        {/* RIGHT */}
        <div className="w-full md:w-1/2 p-8 md:p-12">

          <motion.h2
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold mb-8"
          >
            Sign In
          </motion.h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">

            <motion.input
              whileFocus={{ scale: 1.02 }}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <motion.input
              whileFocus={{ scale: 1.02 }}
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="relative">

              <motion.input
                whileFocus={{ scale: 1.02 }}
                type={showPassword ? "text" : "password"}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-white"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>

            {/* BUTTON (same theme match already perfect) */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={loading}
              className="bg-purple-600 py-3 rounded-xl font-semibold transition"
            >
              {loading ? "Signing in..." : "Sign In"}
            </motion.button>

          </form>

          <div className="flex justify-between mt-6 text-sm text-gray-400">
            <span
              className="hover:text-white cursor-pointer"
              onClick={() => router.push("/forgot-password")}
            >
              Forgot password?
            </span>

            <span
              className="text-purple-400 hover:text-purple-300 cursor-pointer"
              onClick={() => router.push("/register")}
            >
              Sign up
            </span>
          </div>

        </div>
      </motion.div>
    </div>
  );
}