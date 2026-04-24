"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

type OTPClientProps = {
  email: string;
};

export default function OTPClient({ email }: OTPClientProps) {
  const router = useRouter();

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    setAnimateIn(true);
  }, []);

  const handleVerify = async () => {
    if (!otp) {
      alert("Please enter OTP!");
      return;
    }

    if (!email) {
      alert("Email missing. Please login again.");
      router.push("/login");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("token", data.token);
        router.push("/dashboard");
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);

    try {
      await fetch("/api/resend-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      alert("OTP resent!");
    } catch (error) {
      alert("Failed to resend OTP");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#05060a] text-white overflow-hidden px-4">

      {/* 🌌 Floating Background Blobs */}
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
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: animateIn ? 1 : 0, scale: animateIn ? 1 : 0.9 }}
        transition={{ type: "spring", stiffness: 80 }}
        className="w-[380px] p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-2xl shadow-2xl text-center"
      >

        {/* TITLE */}
        <h2 className="text-3xl font-bold mb-2">
          Enter OTP
        </h2>

        <p className="text-gray-400 text-sm mb-6">
          We’ve sent a code to{" "}
          <span className="text-purple-400">{email || "your email"}</span>
        </p>

        {/* OTP INPUT */}
        <motion.input
          whileFocus={{ scale: 1.05 }}
          type="text"
          placeholder="6-digit OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-center tracking-widest text-lg outline-none focus:ring-2 focus:ring-purple-500"
        />

        {/* VERIFY BUTTON */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleVerify}
          disabled={loading}
          className="w-full mt-4 bg-purple-600 py-3 rounded-xl font-semibold transition"
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </motion.button>

        {/* RESEND */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleResend}
          disabled={resending}
          className="w-full mt-3 bg-white/5 border border-white/10 py-3 rounded-xl text-gray-300 hover:text-white transition"
        >
          {resending ? "Resending..." : "Resend OTP"}
        </motion.button>

        {/* BACK */}
        <p
          onClick={() => router.push("/login")}
          className="mt-5 text-sm text-gray-400 hover:text-white cursor-pointer transition"
        >
          Back to login
        </p>

      </motion.div>
    </div>
  );
}