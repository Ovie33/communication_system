import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { dbConnect } from '@/lib/mongodb';
import Users from '@/app/models/User';


export async function POST(req: Request) {
  const { firstName, lastName, email, password, role, avatar } = await req.json();
  await dbConnect();
  const existingUser = await Users.findOne({ email });
  if (existingUser) return NextResponse.json({ message: 'Email already exists' }, { status: 400 });

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await Users.create({ firstName, lastName, email, password: hashedPassword, role, avatar });
  return NextResponse.json({ message: 'User registered', user: newUser });
}
