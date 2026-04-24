import { NextResponse } from "next/server";
import connectDB from "@/app/lib/db";
import Blog from "@/app/lib/models/blog";

// GET ALL
export async function GET() {
  await connectDB();
  const blogs = await Blog.find().sort({ createdAt: -1 });
  return NextResponse.json(blogs);
}

// CREATE
export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();
  const blog = await Blog.create(body);
  return NextResponse.json(blog);
}