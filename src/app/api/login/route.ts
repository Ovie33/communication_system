import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import Users from "@/app/models/User";
import { dbConnect } from "@/lib/mongodb";
import { cookies } from "next/headers";
import { signJwt } from "@/lib/jwt";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  await dbConnect();

  const user = await Users.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return NextResponse.json(
      { message: "Invalid credentials" },
      { status: 401 }
    );
  }

  const token = signJwt({ id: user._id, role: user.role });

  // const cookieStore = cookies();
  // cookieStore.set("token", token, {
  //   httpOnly: true,
  //   secure: process.env.NODE_ENV === "production",
  //   sameSite: "strict",
  //   path: "/",
  // });

  return NextResponse.json({
    message: "Login successful",
    token,
    user: {
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      avatar: user.avatar,
      email: user.email,
    },
  });
}
