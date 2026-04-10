"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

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
        if (data.name !== username) {
          alert("Username does not match registered account!");
          setLoading(false);
          return;
        }
        router.push("/dashboard");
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
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">

      {/* Background glow circles */}
      <div className="absolute w-96 h-96 bg-blue-500 rounded-full opacity-20 blur-3xl animate-pulseSlow top-[-100px] left-[-100px]"></div>
      <div className="absolute w-72 h-72 bg-purple-500 rounded-full opacity-15 blur-3xl animate-pulseSlow bottom-[-50px] right-[-50px]"></div>

      <div className="flex w-[950px] h-[540px] rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-lg relative">

        {/* LEFT SIDE */}
        <div className="w-1/2 relative bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex flex-col justify-center items-center p-12">
          <h1 className="text-5xl font-extrabold mb-4 tracking-wide animate-fadeIn">Welcome</h1>
          <p className="text-sm text-center opacity-80 max-w-xs animate-fadeIn delay-200">
            Enter your details and start your journey with us.
          </p>
          <div className="absolute w-72 h-72 bg-blue-400 opacity-20 rounded-full blur-3xl top-[-50px] left-[-50px] animate-pulseSlow"></div>
          <div className="absolute right-[-90px] top-0 w-[180px] h-full bg-gray-900 rounded-l-full"></div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-1/2 bg-white/10 backdrop-blur-xl flex flex-col justify-center p-12 text-white relative">
          <h2 className="text-3xl font-bold mb-8 animate-fadeIn">Sign In</h2>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)}
              className="bg-white/20 border border-white/20 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300 text-white animate-fadeIn delay-100 hover:scale-[1.03] transition-all" />

            <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)}
              className="bg-white/20 border border-white/20 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300 text-white animate-fadeIn delay-200 hover:scale-[1.03] transition-all" />

            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)}
              className="bg-white/20 border border-white/20 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300 text-white animate-fadeIn delay-300 hover:scale-[1.03] transition-all" />

            <button type="submit" disabled={loading} 
              className="bg-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-300 hover:scale-[1.03] animate-fadeIn delay-400">
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="flex justify-between items-center mt-6 text-sm text-gray-300 animate-fadeIn delay-500">
            <span className="cursor-pointer hover:underline" onClick={() => router.push("/forgot-password")}>Forgot password?</span>
            <span className="cursor-pointer text-blue-400 hover:underline" onClick={() => router.push("/register")}>Sign up</span>
          </div>
        </div>
      </div>

      {/* Animations */}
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
        .animate-pulseSlow { animation: pulseSlow 3s infinite; }
      `}</style>
    </div>
  );
}