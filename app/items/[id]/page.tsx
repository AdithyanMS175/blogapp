"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";



export default function page() {
  const [title,setTitle] = useState();
  const [content,setContent] = useState();
  const { id } = useParams();
  console.log(id);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    const allBlogs = await fetch(`/api/items/${id}`, {
      method: "GET",
    });
    const res = await allBlogs.json();
    console.log(res);

    setTitle(res.title);
    setContent(res.content);
  };

  return (
    <div className="bg-white">
      <div className="flex min-h-screen text-black items-center bg-zinc-50 font-sans flex-col ">
        <h1 className="text-4xl"> Blog APP </h1>

       
          <div
            
            className=" bg-pink-300 rounded-4xl p-5 flex flex-col w-100 h-100"
          >
            <h2 className="bg-white rounded-4xl p-2">{title}</h2>
            <h2 className="bg-white rounded-4xl p-2">{content}</h2>
          </div>
        
      </div>
    </div>
  );
}
