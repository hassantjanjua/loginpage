async function getBlog(id: string) {
  const res = await fetch(`http://localhost:3000/api/blog/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch blog");
  }

  return res.json();
}

export default async function BlogDetail({
  params,
}: {
  params: { id: string };
}) {
  const blog = await getBlog(params.id);

  return (
    <div className="min-h-screen p-6 bg-[#05060a] text-white">
      <h1 className="text-3xl font-bold">{blog.title}</h1>
      <p className="mt-4 text-gray-300">{blog.content}</p>
    </div>
  );
}