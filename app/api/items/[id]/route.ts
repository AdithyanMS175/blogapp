import { connectDB } from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import blogs from "@/models/blogModel";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const {id} = await params;
    const allBlogs = await blogs.findById({ _id: id });
    console.log(allBlogs);

    return NextResponse.json(allBlogs, { status: 201 });
  } catch (err) {
    console.log(err);
    return NextResponse.json(err, { status: 500 });
  }
}
