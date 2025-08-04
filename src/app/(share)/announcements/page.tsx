'use client';
import { useEffect, useState } from 'react';

interface Announcement {
  _id: string;
  title: string;
  content: string;
  createdBy: string;
  createdAt: string;
}

export default function AnnouncementsPage() {
  const [data, setData] = useState<Announcement[]>([]);

  useEffect(() => {
    fetch('/api/announcement').then(res => res.json()).then(setData);
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Announcements</h2>
      <ul className="space-y-4">
        {data.map((a) => (
          <li key={a._id} className="border p-4 rounded">
            <h3 className="font-semibold text-lg">{a.title}</h3>
            <p>{a.content}</p>
            <small className="text-gray-500">By {a.createdBy} on {new Date(a.createdAt).toLocaleDateString()}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
