"use client"

import Link from "next/link";
import { useState } from "react";

export default function page() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const addBlog = async () => {
    if (title || content) {
      try {
        const blog = { title, content };
        const res = await fetch("/api/items", {
          method: "POST",
          body: JSON.stringify(blog),
        });
        if(res.status == 201){
          alert("Blog Added Successfully")
          setTitle("")
          setContent("")
        }
        
      } catch (err) {
        console.log(err);
      }
    } else {
      alert("Fill the form Completely");
    }
  };

  console.log(title);
  console.log(content);
  

  return (
    <div className="min-h-screen bg-white text-black flex justify-center items-center gap-3 flex-col">
      <Link href={"/"} className="hover:underline bg-green-400 p-3 text-white ">
        Home
      </Link>

      <div className="w-100 h-100 flex flex-col border justify-around p-5 bg-blue-300">
        <h3 className="text-center text-3xl text-white">Add Blog</h3>
        <input
          className="border p-3 bg-white"
          type="text"
          placeholder="title"
          onChange={(e)=>setTitle(e.target.value)}
        />
        <textarea
          className="border p-5 bg-white"
          placeholder="content"
          onChange={(e)=>setContent(e.target.value)}

        ></textarea>
        <button onClick={addBlog} className="bg-white items-center">Submit</button>
      </div>
    </div>
  );
}
