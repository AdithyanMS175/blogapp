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

  console.log(allBlogs);

  return (
    <div className="flex min-h-screen text-black items-center gap-3 bg-zinc-50 font-sans flex-col ">
      <h1 className="text-4xl"> Blog APP </h1>
      <button onClick={()=> router.push(`/add`)} className="bg-red-500 p-3 text-white">Add Blog</button>
      <div className=" flex gap-3 flex-wrap w-full">
      {allBlogs.map((item) => (
        <div
          onClick={() => router.push(`/items/${item._id}`)}
          key={item._id}
          className=" bg-pink-300 rounded-4xl p-5 flex flex-col w-55 h-35"
        >
          <h4 className="text-white">{item.createdAt}</h4>
          <h2 className="bg-white rounded-4xl p-2">{item.title}</h2>
        </div>
      ))}
      </div>
    </div>
  );
}
