
import Course from "@/app/models/Course";
import { dbConnect } from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  await dbConnect();
  await Course.findByIdAndDelete(params.id);
  return NextResponse.json({ message: "Course deleted" });
}

