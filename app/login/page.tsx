"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ SAME ANIMATION STYLE AS REGISTER PAGE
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
        headers: {
          "Content-Type": "application/json",
        },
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
      console.error(error);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden text-white">

      {/* Background glow */}
      <div className="absolute w-96 h-96 bg-blue-500 rounded-full opacity-20 blur-3xl animate-pulseSlow top-[-100px] left-[-100px]"></div>
      <div className="absolute w-72 h-72 bg-purple-500 rounded-full opacity-15 blur-3xl animate-pulseSlow bottom-[-50px] right-[-50px]"></div>

      {/* Card with REGISTER STYLE ANIMATION */}
      <form
        onSubmit={handleLogin}
        className={`w-[380px] p-8 rounded-3xl bg-white/10 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] text-center relative transition-all duration-700 ${
          animateIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >

        <h1 className="text-3xl font-bold mb-2 animate-fadeIn">
          Welcome Back
        </h1>

        <p className="text-gray-300 text-sm mb-6 animate-fadeIn delay-200">
          Login to continue to your dashboard
        </p>

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-3 rounded-xl bg-white/20 border border-white/20 text-white outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300 animate-fadeIn delay-300"
        />

        {/* PASSWORD */}
        <div className="relative mb-4 animate-fadeIn delay-400">

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-xl bg-white/20 border border-white/20 text-white outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300 pr-16"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-300"
          >
            {showPassword ? "hide" : "show"}
          </button>

        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all hover:scale-[1.03] animate-fadeIn delay-500"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Footer */}
        <p className="mt-5 text-sm text-gray-400 animate-fadeIn delay-500">
          Don’t have an account?{" "}
          <span
            onClick={() => router.push("/register")}
            className="text-blue-400 cursor-pointer hover:underline"
          >
            Sign up
          </span>
        </p>

      </form>

      {/* SAME ANIMATIONS AS REGISTER */}
      <style jsx>{`
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s forwards;
        }

        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }

        @keyframes pulseSlow {
          0%, 100% { transform: scale(1); opacity: 0.2; }
          50% { transform: scale(1.1); opacity: 0.25; }
        }

        .animate-pulseSlow {
          animation: pulseSlow 3s infinite;
        }
      `}</style>

    </div>
  );
}