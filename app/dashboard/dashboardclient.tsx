"use client";

import { useSearchParams } from "next/navigation";

export default function DashboardClient() {
  const searchParams = useSearchParams();
  const username = searchParams.get("name");

  return (
    <div className="flex items-center justify-center min-h-screen">
      <h1>Welcome {username}</h1>
    </div>
  );
}