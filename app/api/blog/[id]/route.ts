import { NextResponse } from "next/server";
import connectDB from "@/app/lib/db";
import Blog from "@/app/lib/models/blog";

// UPDATE
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;  // ✅ await params
  const body = await req.json();
  const updated = await Blog.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json(updated);
}

// DELETE
export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;  // ✅ await params
  await Blog.findByIdAndDelete(id);
  return NextResponse.json({ message: "Deleted" });
}