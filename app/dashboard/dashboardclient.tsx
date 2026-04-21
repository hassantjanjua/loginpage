"use client";

import { useRouter } from "next/navigation";

export default function DashboardClient() {
  const router = useRouter();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden px-4">

      {/* Background glow circles */}
      <div className="absolute w-96 h-96 bg-blue-500 rounded-full opacity-20 blur-3xl animate-pulseSlow top-[-100px] left-[-100px]"></div>
      <div className="absolute w-72 h-72 bg-purple-500 rounded-full opacity-15 blur-3xl animate-pulseSlow bottom-[-50px] right-[-50px]"></div>

      {/* CARD */}
      <div className="flex flex-col md:flex-row w-full max-w-[950px] h-auto md:h-[540px] rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-lg relative">

        {/* LEFT SIDE */}
        <div className="w-full md:w-1/2 relative bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex flex-col justify-center items-center p-8 md:p-12 text-center">

          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-wide animate-fadeIn">
            Dashboard
          </h1>

          <p className="text-sm opacity-80 max-w-xs animate-fadeIn delay-200">
            Welcome to your secure dashboard panel.
          </p>

          <div className="absolute w-72 h-72 bg-blue-400 opacity-20 rounded-full blur-3xl top-[-50px] left-[-50px] animate-pulseSlow"></div>
          <div className="absolute right-[-90px] top-0 w-[180px] h-full bg-gray-900 rounded-l-full hidden md:block"></div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full md:w-1/2 bg-white/10 backdrop-blur-xl text-white relative flex flex-col">

          {/* CENTER */}
          <div className="flex-1 flex flex-col justify-center items-center p-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold animate-fadeIn">
              Welcome Back 👋
            </h2>

            <p className="text-gray-300 mt-3 text-sm md:text-base animate-fadeIn delay-200">
              You are successfully logged in
            </p>
          </div>

          {/* BUTTONS */}
          <div className="pb-10 flex flex-col items-center gap-4 animate-fadeIn delay-300 px-4">

            <button
              onClick={() => alert("Profile coming soon")}
              className="w-full max-w-xs bg-white/20 border border-white/20 py-3 rounded-xl hover:scale-[1.03] transition-all"
            >
              View Profile
            </button>

            <button
              onClick={() => alert("Settings coming soon")}
              className="w-full max-w-xs bg-white/20 border border-white/20 py-3 rounded-xl hover:scale-[1.03] transition-all"
            >
              Settings
            </button>

            <button
              onClick={() => router.push("/login")}
              className="w-full max-w-xs bg-red-500 py-3 rounded-xl hover:bg-red-600 transition-all"
            >
              Logout
            </button>

          </div>
        </div>
      </div>

      {/* ANIMATIONS */}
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