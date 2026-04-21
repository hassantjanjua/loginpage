"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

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
        headers: {
          "Content-Type": "application/json",
        },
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
      console.error(error);
      alert("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) return;

    setResending(true);

    try {
      await fetch("/api/resend-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      alert("OTP resent!");
    } catch (error) {
      console.error(error);
      alert("Failed to resend OTP");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden text-white">
      <div className="absolute w-96 h-96 bg-blue-500 rounded-full opacity-20 blur-3xl animate-pulseSlow top-[-100px] left-[-100px]"></div>
      <div className="absolute w-72 h-72 bg-purple-500 rounded-full opacity-15 blur-3xl animate-pulseSlow bottom-[-50px] right-[-50px]"></div>

      <div
        className={`w-[380px] p-8 rounded-3xl bg-white/10 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] text-center relative transition-all duration-700 ${
          animateIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="text-3xl font-bold mb-2 animate-fadeIn">
          Enter OTP
        </h2>

        <p className="text-gray-300 text-sm mb-6 animate-fadeIn delay-200">
          We’ve sent a code to{" "}
          <span className="text-blue-400">{email || "your email"}</span>
        </p>

        <input
          type="text"
          placeholder="6-digit OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full p-3 rounded-xl bg-white/20 border border-white/20 text-center tracking-widest text-lg outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-300 animate-fadeIn delay-300"
        />

        <button
          onClick={handleVerify}
          disabled={loading}
          className="w-full mt-4 bg-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all hover:scale-[1.03] animate-fadeIn delay-400"
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>

        <button
          onClick={handleResend}
          disabled={resending}
          className="w-full mt-3 bg-white/20 border border-white/20 py-3 rounded-xl hover:scale-[1.03] transition-all animate-fadeIn delay-500"
        >
          {resending ? "Resending..." : "Resend OTP"}
        </button>

        <p
          onClick={() => router.push("/login")}
          className="mt-5 text-sm text-gray-400 cursor-pointer hover:text-white transition"
        >
          Back to login
        </p>
      </div>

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
