import { NextResponse } from "next/server";
import connectDB from "@/app/lib/db";
import Blog from "@/app/lib/models/blog";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
});

// UPDATE
export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  await connectDB();
  const { id } = await context.params;

  const formData = await req.formData();
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  const imageFile = formData.get("image");

  const updateData: Record<string, string> = { title, content };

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

    updateData.imageUrl = uploadResult.secure_url;
  }

  const updated = await Blog.findByIdAndUpdate(id, updateData, { new: true });
  return NextResponse.json(updated);
}

// DELETE
export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  await connectDB();
  const { id } = await context.params;
  await Blog.findByIdAndDelete(id);
  return NextResponse.json({ message: "Deleted" });
}