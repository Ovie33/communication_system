
import Message from '@/app/models/Message';
import { dbConnect } from '@/lib/mongodb';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await dbConnect();

  if (req.method === 'GET') {
    const { userId, peerId } = req.query;
    try {
      const messages = await Message.find({
        $or: [
          { senderId: userId, receiverId: peerId },
          { senderId: peerId, receiverId: userId }
        ]
      }).sort({ timestamp: 1 });
      res.status(200).json(messages);
    } catch (err) {
      res.status(500).json({ message: 'Error fetching messages' });
    }
  } else if (req.method === 'POST') {
    const { senderId, receiverId, content } = req.body;
    try {
      const newMsg = await Message.create({ senderId, receiverId, content });
      res.status(201).json(newMsg);
    } catch (err) {
      res.status(500).json({ message: 'Error sending message' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
