import Users from '@/app/models/User';
import { dbConnect } from '@/lib/mongodb';
import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  await dbConnect();
  const users = await Users.find({});
  return NextResponse.json(users);
}