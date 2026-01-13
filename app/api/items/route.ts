import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import blogs from "@/models/blogModel"

export async function POST(req:Request) {
    try{
        await connectDB()
    const body = await req.json()
    const newBlogs = await blogs.create(body)
    console.log(newBlogs);

    return NextResponse.json(newBlogs,{status:201})

    }catch(err){
        console.log(err);
        return NextResponse.json(err,{status:500})
        
    }

}





export async function GET(req:Request) {
    try{
        await connectDB()
    
    const allBlogs = await blogs.find()
    console.log(allBlogs);

    return NextResponse.json(allBlogs,{status:201})

    }catch(err){
        console.log(err);
        return NextResponse.json(err,{status:500})
        
    }

}