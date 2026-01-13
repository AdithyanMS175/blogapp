"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Blog {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
}

export default function Home() {
  const [allBlogs, setAllBlogs] = useState<Blog[]>([]);
  const router = useRouter();

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    const allBlogs = await fetch("/api/items");
    setAllBlogs(await allBlogs.json());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-100 to-zinc-200 text-black px-6 py-10">
      
      {/* Header */}
      <div className="flex flex-col items-center gap-4 mb-10">
        <h1 className="text-4xl font-bold tracking-wide">Blog App</h1>
        <button
          onClick={() => router.push("/add")}
          className="bg-red-500 hover:bg-red-600 transition text-white px-6 py-2 rounded-full shadow-md"
        >
          + Add Blog
        </button>
      </div>

      {/* Blog Grid */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {allBlogs.map((item) => (
          <div
            key={item._id}
            onClick={() => router.push(`/items/${item._id}`)}
            className="cursor-pointer bg-white rounded-2xl p-5 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            <p className="text-xs text-gray-500 mb-2">
              {new Date(item.createdAt).toLocaleDateString()}
            </p>

            <h2 className="text-lg font-semibold line-clamp-2">
              {item.title}
            </h2>

            <div className="mt-4 text-sm text-red-500 font-medium">
              Read more →
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
