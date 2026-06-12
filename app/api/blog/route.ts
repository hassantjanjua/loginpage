import { NextResponse } from "next/server";
import connectDB from "@/app/lib/db";
import Blog from "@/app/lib/models/blog";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
});

// GET ALL
export async function GET() {
  await connectDB();
  const blogs = await Blog.find().sort({ createdAt: -1 });
  return NextResponse.json(blogs);
}

// CREATE
export async function POST(req: Request) {
  await connectDB();

  const formData = await req.formData();
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const imageFile = formData.get("image");

  let imageUrl = "";

  if (imageFile && imageFile instanceof File && imageFile.size > 0) {
    const arrayBuffer = await imageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadResult = await new Promise<{ secure_url: string }>(
      (resolve, reject) => {
        cloudinary.uploader
          .upload_stream({ folder: "blog" }, (error, result) => {
            if (error || !result) return reject(error);
            resolve(result);
          })
          .end(buffer);
      }
    );

    imageUrl = uploadResult.secure_url;
  }

  const blog = await Blog.create({ title, content, imageUrl });
  return NextResponse.json(blog);
}