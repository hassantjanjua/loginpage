"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [animateIn, setAnimateIn] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setAnimateIn(true);
  }, []);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("Please fill all fields!");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Account created! Now login.");
        router.push("/login");
      } else {
        alert(data.error || "Error creating account!");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      
      {/* Background glow circles */}
      <div className="absolute w-96 h-96 bg-blue-500 rounded-full opacity-20 blur-3xl animate-pulseSlow top-[-100px] left-[-100px]"></div>
      <div className="absolute w-72 h-72 bg-purple-500 rounded-full opacity-15 blur-3xl animate-pulseSlow bottom-[-50px] right-[-50px]"></div>

      {/* Centered Register Card */}
      <div
        className={`w-[500px] rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.5)] p-12 text-white transform transition-all duration-700 ${
          animateIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-3xl font-bold mb-8 text-center animate-fadeIn">
          Create Account
        </h2>

        <form className="flex flex-col gap-5" onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Username"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-white/20 border border-white/20 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300 text-white animate-fadeIn delay-100 hover:scale-[1.03] transition-all"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-white/20 border border-white/20 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300 text-white animate-fadeIn delay-200 hover:scale-[1.03] transition-all"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-white/20 border border-white/20 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300 text-white animate-fadeIn delay-300 hover:scale-[1.03] transition-all"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-300 hover:scale-[1.03] animate-fadeIn delay-400"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <div className="flex justify-center items-center mt-6 text-sm text-gray-300 animate-fadeIn delay-500">
          <span
            className="cursor-pointer text-blue-400 hover:underline"
            onClick={() => router.push("/login")}
          >
            Already have an account? Login
          </span>
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s forwards;
        }
        .delay-100 {
          animation-delay: 0.1s;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-300 {
          animation-delay: 0.3s;
        }
        .delay-400 {
          animation-delay: 0.4s;
        }
        .delay-500 {
          animation-delay: 0.5s;
        }

        @keyframes pulseSlow {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.2;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.25;
          }
        }
        .animate-pulseSlow {
          animation: pulseSlow 3s infinite;
        }
      `}</style>
    </div>
  );
}