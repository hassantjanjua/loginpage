import { NextResponse } from "next/server";
import connectDB from "@/app/lib/db";
import User from "@/app/lib/models/user";
import bcrypt from "bcryptjs";
import { generateOTP } from "@/app/lib/otp";
import { sendOTPEmail } from "@/app/lib/mailer";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { email, password } = await req.json();

    const cleanEmail = email.trim().toLowerCase();

    const user = await User.findOne({ email: cleanEmail });

    if (!user) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    // ✅ OTP GENERATE
    const otp = generateOTP();

    // ✅ SAVE OTP
    user.otp = otp;
    user.otpExpiry = new Date(Date.now() + 5 * 60 * 1000); // 5 min
    await user.save();

    // ✅ SEND EMAIL
    await sendOTPEmail(cleanEmail, otp);

    return NextResponse.json({
      message: "OTP sent to email",
    });

  } catch (err) {
    console.error("LOGIN ERROR:", err);
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}