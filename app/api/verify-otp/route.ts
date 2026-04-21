import { NextResponse } from "next/server";
import connectDB from "@/app/lib/db";
import User from "@/app/lib/models/user";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { email, otp } = await req.json();

    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    if (user.otp !== otp) {
      return NextResponse.json(
        { message: "Invalid OTP" },
        { status: 401 }
      );
    }

    if (new Date() > user.otpExpiry) {
      return NextResponse.json(
        { message: "OTP expired" },
        { status: 410 }
      );
    }

    user.otp = null;
    user.otpExpiry = null;
    await user.save();

    return NextResponse.json({
      message: "Login successful",
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}