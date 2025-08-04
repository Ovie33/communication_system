import { NextRequest, NextResponse } from 'next/server';
import { dbConnect } from '@/lib/mongodb';
import Announcement from '@/app/models/Announcement';
import { verifyJwt } from '@/lib/jwt';


export async function POST(req: NextRequest) {
  await dbConnect();

  

  const token = req.cookies.get('token')?.value;
  const payload = verifyJwt(token || '');

  if (!payload) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const { title, content } = await req.json();

  const newAnnouncement = await Announcement.create({
    title,
    content,
    createdBy: payload.id,
  });

  return NextResponse.json({ message: 'Announcement created', announcement: newAnnouncement });
}

export async function GET() {
  await dbConnect();
  const announcements = await Announcement.find().populate('createdBy', 'firstName lastName');
  return NextResponse.json({ announcements });
}

