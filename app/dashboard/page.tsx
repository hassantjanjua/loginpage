"use client";

import { useSearchParams } from "next/navigation";

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const username = searchParams.get("name"); // ye login page se username lega

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-800 via-gray-900 to-black text-white">
      <div className="bg-white/10 backdrop-blur-xl p-16 rounded-3xl shadow-[0_20px_80px_rgba(0,0,0,0.7)] text-center w-[600px]">
        <h1 className="text-5xl font-bold mb-6">Dashboard</h1>
        <p className="text-xl">Welcome, <span className="text-blue-400">{username}</span>!</p>
        <p className="mt-4 text-gray-300">This is your dashboard. All your data will appear here.</p>
      </div>
    </div>
  );
}