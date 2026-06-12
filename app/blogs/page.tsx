"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Post = {
  _id: string;
  title: string;
  content: string;
  imageUrl?: string;
};

export default function BlogPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/blog", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to fetch posts");
      const data: Post[] = await res.json();
      setPosts(data);
    } catch (err) {
      setError("Could not load posts. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
    const interval = setInterval(fetchPosts, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen relative bg-[#05060a] text-white overflow-hidden">

      {/* BACKGROUND BLOBS */}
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

      {/* MAIN */}
      <div className="max-w-3xl mx-auto px-6 py-12 relative z-10">

        {/* BACK BUTTON */}
        <button
          onClick={() => window.history.back()}
          className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white transition-all text-sm"
        >
          ← Back
        </button>

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl font-extrabold">Blog 📝</h1>
          <p className="text-gray-400 mt-2">
            All posts, updated in real time from the dashboard.
          </p>
        </motion.div>

        {/* ERROR */}
        {error && (
          <div className="mb-6 p-3 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* LOADING */}
        {isLoading && posts.length === 0 && (
          <p className="text-gray-500 animate-pulse">Loading posts...</p>
        )}

        {/* EMPTY */}
        {!isLoading && posts.length === 0 && !error && (
          <p className="text-gray-500">No posts published yet.</p>
        )}

        {/* POSTS */}
        <div className="grid gap-6">
          {posts.map((post, i) => (
            <motion.div
              key={post._id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:border-white/20 transition-all"
            >
              {post.imageUrl && (
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full max-h-64 object-cover rounded-2xl mb-4 border border-white/10"
                />
              )}
              <span className="text-xs text-purple-400 font-medium mb-1 block">
                Post #{i + 1}
              </span>
              <h2 className="text-xl font-bold text-white leading-snug mb-3">
                {post.title}
              </h2>
              <div className="border-t border-white/5 my-3" />
              <p className="text-gray-400 text-sm leading-relaxed">
                {post.content}
              </p>
              <div className="mt-4 flex items-center gap-3">
                <span className="text-xs text-gray-600">
                  {post.content.length} characters
                </span>
                <span className="text-xs text-gray-700">•</span>
                <span className="text-xs text-gray-600">
                  {post.content.split(" ").filter(Boolean).length} words
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}