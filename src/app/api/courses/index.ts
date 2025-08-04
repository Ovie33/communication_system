
import Course from "@/app/models/Course";
import { dbConnect } from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  await dbConnect();
  const courses = await Course.find().populate("lecturer");
  return NextResponse.json(courses);
}

export async function POST(req: Request) {
  await dbConnect();
  const body = await req.json();
  const newCourse = await Course.create(body);
  return NextResponse.json(newCourse);
}
