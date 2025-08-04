"use client";

import { useEffect, useState } from "react";

interface Announcement {
  _id: string;
  title: string;
  content: string;
  likes: number;
  createdAt: string;
  createdBy?: {
    firstName: string;
    lastName: string;
  };
}

export default function AllAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/announcements")
      .then((res) => res.json())
      .then((data) => {
        setAnnouncements(data.announcements || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-800">All Announcements</h1>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : announcements.length === 0 ? (
        <p className="text-gray-600">No announcements available.</p>
      ) : (
        <div className="space-y-6">
          {announcements.map((ann) => (
            <div
              key={ann._id}
              className="bg-white border border-gray-200 p-5 rounded-xl shadow-sm"
            >
              <h2 className="text-xl font-semibold text-blue-700">{ann.title}</h2>
              <p className="text-gray-800 mt-2">{ann.content}</p>
              <div className="text-sm text-gray-500 mt-3">
                Posted by{" "}
                <span className="font-medium">
                  {ann.createdBy?.firstName} {ann.createdBy?.lastName}
                </span>{" "}
                • {new Date(ann.createdAt).toLocaleString()}
              </div>
              <div className="text-sm text-green-600 mt-1">👍 Likes: {ann.likes || 0}</div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
