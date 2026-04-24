"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    setAnimateIn(true);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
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

      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      alert("OTP sent to your email 📧");
      router.push(`/otp?email=${encodeURIComponent(email)}`);
    } catch (error) {
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#05060a] text-white overflow-hidden px-4">

      {/* 🌌 Animated Background Blobs */}
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute w-[420px] h-[420px] bg-purple-600 blur-[160px] opacity-20 rounded-full top-[-120px] left-[-120px]"
      />

      <motion.div
        animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute w-[350px] h-[350px] bg-blue-600 blur-[160px] opacity-20 rounded-full bottom-[-120px] right-[-120px]"
      />

      {/* CARD */}
      <motion.form
        onSubmit={handleLogin}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: animateIn ? 1 : 0, scale: animateIn ? 1 : 0.9 }}
        transition={{ type: "spring", stiffness: 80 }}
        className="w-[380px] p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl shadow-2xl text-center"
      >

        {/* TITLE */}
        <h1 className="text-3xl font-bold mb-2">
          Welcome Back
        </h1>

        <p className="text-gray-400 text-sm mb-6">
          Login to continue your dashboard 🚀
        </p>

        {/* EMAIL */}
        <motion.input
          whileFocus={{ scale: 1.02 }}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-3 rounded-xl bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-purple-500"
        />

        {/* PASSWORD */}
        <div className="relative mb-4">

          <motion.input
            whileFocus={{ scale: 1.02 }}
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-xl bg-white/5 border border-white/10 outline-none focus:ring-2 focus:ring-purple-500 pr-14"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white"
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>

        {/* BUTTON */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={loading}
          className="w-full bg-purple-600 py-3 rounded-xl font-semibold transition"
        >
          {loading ? "Logging in..." : "Login"}
        </motion.button>

        {/* FOOTER */}
        <p className="mt-5 text-sm text-gray-400">
          Don’t have an account?{" "}
          <span
            onClick={() => router.push("/register")}
            className="text-purple-400 cursor-pointer hover:underline"
          >
            Sign up
          </span>
        </p>

      </motion.form>
    </div>
  );
}