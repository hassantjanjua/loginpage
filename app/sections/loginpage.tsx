"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // ADDED ONLY THIS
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
      console.error(err);
      alert("Something went wrong. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden px-4">

      {/* Background glow circles */}
      <div className="absolute w-96 h-96 bg-blue-500 rounded-full opacity-20 blur-3xl animate-pulseSlow top-[-100px] left-[-100px]"></div>
      <div className="absolute w-72 h-72 bg-purple-500 rounded-full opacity-15 blur-3xl animate-pulseSlow bottom-[-50px] right-[-50px]"></div>

      {/* CARD */}
      <div className="flex flex-col md:flex-row w-full max-w-[950px] h-auto md:h-[540px] rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-lg relative">

        {/* LEFT SIDE */}
        <div className="w-full md:w-1/2 relative bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex flex-col justify-center items-center p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-wide animate-fadeIn text-center">
            Welcome
          </h1>
          <p className="text-sm text-center opacity-80 max-w-xs animate-fadeIn delay-200">
            Enter your details and start your journey with us.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full md:w-1/2 bg-white/10 backdrop-blur-xl flex flex-col justify-center p-6 md:p-12 text-white relative">

          <h2 className="text-2xl md:text-3xl font-bold mb-8 animate-fadeIn text-center md:text-left">
            Sign In
          </h2>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-white/20 border border-white/20 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300 text-white animate-fadeIn delay-100 hover:scale-[1.03] transition-all"
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white/20 border border-white/20 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300 text-white animate-fadeIn delay-200 hover:scale-[1.03] transition-all"
            />

            {/* PASSWORD */}
            <div className="relative animate-fadeIn delay-300">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/20 border border-white/20 rounded-xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300 text-white hover:scale-[1.03] transition-all"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white transition text-sm"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-300 hover:scale-[1.03] animate-fadeIn delay-400"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>

          </form>

          <div className="flex justify-between items-center mt-6 text-sm text-gray-300 animate-fadeIn delay-500">
            <span
              className="cursor-pointer hover:underline"
              onClick={() => router.push("/forgot-password")}
            >
              Forgot password?
            </span>
            <span
              className="cursor-pointer text-blue-400 hover:underline"
              onClick={() => router.push("/register")}
            >
              Sign up
            </span>
          </div>

        </div>
      </div>

      {/* ANIMATIONS */}
      <style jsx>{`
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .animate-fadeIn { animation: fadeIn 0.8s forwards; }
        .delay-100 { animation-delay: 0.1s; }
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