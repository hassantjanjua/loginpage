"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

type Post = {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
};

type RawPost = {
  _id: string;
  title: string;
  content: string;
  imageUrl?: string;
};

export default function DashboardClient() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ✅ GET ALL POSTS FROM DB
  const fetchPosts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/blog");
      if (!res.ok) throw new Error("Failed to fetch posts");
      const data: RawPost[] = await res.json();
      const formatted = data.map((p) => ({
        id: String(p._id),
        title: p.title,
        content: p.content,
        imageUrl: p.imageUrl,
      }));
      setPosts(formatted);
    } catch (err) {
      setError("Could not load posts. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchPosts();
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setImage(file);
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImagePreview(null);
    }
  };

  const resetForm = () => {
    setTitle("");
    setContent("");
    setImage(null);
    setImagePreview(null);
    setEditingId(null);
  };

  // ✅ CREATE POST
  const addPost = async () => {
    if (!title || !content) return;
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      if (image) formData.append("image", image);

      const res = await fetch("/api/blog", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Failed to create post");
      resetForm();
      fetchPosts();
    } catch (err) {
      setError("Could not publish post. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ✅ DELETE POST
  const deletePost = async (id: string) => {
    const confirmed = window.confirm("Delete this post? This cannot be undone.");
    if (!confirmed) return;
    try {
      const res = await fetch(`/api/blog/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete post");
      if (editingId === id) resetForm();
      fetchPosts();
    } catch (err) {
      setError("Could not delete post. Please try again.");
    }
  };

  // ✅ START EDIT
  const startEdit = (post: Post) => {
    setEditingId(post.id);
    setTitle(post.title);
    setContent(post.content);
    setImagePreview(post.imageUrl || null);
    setImage(null);
  };

  // ✅ UPDATE POST
  const updatePost = async () => {
    if (!editingId) return;
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      if (image) formData.append("image", image);

      const res = await fetch(`/api/blog/${editingId}`, {
        method: "PUT",
        body: formData,
      });
      if (!res.ok) throw new Error("Failed to update post");
      resetForm();
      fetchPosts();
    } catch (err) {
      setError("Could not update post. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = () => {
    editingId ? updatePost() : addPost();
  };

  return (
    <div className="min-h-screen relative flex bg-[#05060a] text-white overflow-hidden">

      {/* 🌌 BACKGROUND BLOBS */}
      <motion.div
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[400px] h-[400px] bg-purple-600 blur-[160px] opacity-20 rounded-full top-[-120px] left-[-120px]"
      />
      <motion.div
        animate={{ x: [0, -40, 0], y: [0, -20, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[350px] h-[350px] bg-blue-600 blur-[160px] opacity-20 rounded-full bottom-[-120px] right-[-120px]"
      />

      {/* SIDEBAR */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80 }}
        className="w-64 hidden md:flex flex-col p-6 border-r border-white/10 bg-white/5 backdrop-blur-2xl"
      >
        <h1 className="text-xl font-bold mb-10">🧠 Blog CMS</h1>
        <nav className="flex flex-col gap-4 text-gray-400 text-sm">
          {[
            { name: "Dashboard", path: "/dashboard" },
            { name: "Posts", path: "/dashboard" },
            { name: "Blog", path: "/blogs" },
            { name: "Analytics", path: "/analytics" },
            { name: "Settings", path: "/settings" },
          ].map((item, i) => (
            <motion.span
              key={i}
              whileHover={{ x: 6, color: "#fff" }}
              transition={{ type: "spring" }}
              className="cursor-pointer"
              onClick={() => router.push(item.path)}
            >
              {item.name}
            </motion.span>
          ))}
        </nav>
      </motion.div>

      {/* MAIN */}
      <div className="flex-1 p-6 md:p-10 relative z-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h2 className="text-4xl font-extrabold">Dashboard ⚡</h2>
          <p className="text-gray-400">Smooth CMS experience with modern UI</p>
        </motion.div>

        {/* ERROR BANNER */}
        {error && (
          <div className="max-w-3xl mb-4 p-3 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex justify-between">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="ml-4 opacity-60 hover:opacity-100">✕</button>
          </div>
        )}

        {/* FORM */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`max-w-3xl p-6 rounded-3xl backdrop-blur-xl border transition-all ${
            editingId
              ? "border-green-500 shadow-green-500/20 shadow-lg"
              : "border-white/10"
          } bg-white/5`}
        >
          <input
            className="w-full mb-4 p-3 rounded-2xl bg-white/5 border border-white/10"
            placeholder="Post title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="w-full h-28 mb-4 p-3 rounded-2xl bg-white/5 border border-white/10"
            placeholder="Write content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          {/* ✅ IMAGE UPLOAD */}
          <div className="mb-4">
            <label className="block text-xs text-gray-400 mb-2">
              Post Image (optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full text-sm text-gray-400 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-purple-600 file:text-white file:cursor-pointer hover:file:bg-purple-700"
            />
            {imagePreview && (
              <div className="mt-3 relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full max-h-48 object-cover rounded-2xl border border-white/10"
                />
                <button
                  onClick={() => { setImage(null); setImagePreview(null); }}
                  className="absolute top-2 right-2 bg-black/60 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-black"
                >
                  ✕
                </button>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`px-5 py-2 rounded-2xl font-medium disabled:opacity-50 disabled:cursor-not-allowed ${
                editingId ? "bg-green-600" : "bg-purple-600"
              }`}
            >
              {isSubmitting
                ? editingId ? "Updating..." : "Publishing..."
                : editingId ? "Update Post" : "Publish Post"}
            </motion.button>

            {editingId && (
              <button
                onClick={resetForm}
                className="px-5 py-2 rounded-2xl bg-white/10"
              >
                Cancel
              </button>
            )}
          </div>
        </motion.div>

        {/* POSTS */}
        <div className="grid gap-5 mt-10">
          {isLoading && (
            <p className="text-gray-500 animate-pulse">Loading posts...</p>
          )}
          {!isLoading && posts.length === 0 && (
            <p className="text-gray-500">No posts yet</p>
          )}
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-5 backdrop-blur-xl"
            >
              {post.imageUrl && (
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full max-h-52 object-cover rounded-2xl mb-4 border border-white/10"
                />
              )}
              <div className="flex justify-between">
                <div className="flex-1 pr-4">
                  <h3 className="text-lg font-semibold">{post.title}</h3>
                  <p className="text-gray-400 text-sm mt-2 line-clamp-3">
                    {post.content}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => startEdit(post)}
                    className="px-3 py-1 text-xs rounded-lg bg-gray-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deletePost(post.id)}
                    className="px-3 py-1 text-xs rounded-lg bg-red-500/10 text-red-400"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}