
"use client";

import { useEffect, useState } from "react";

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    const res = await fetch("/api/announcements");
    const data = await res.json();
    setAnnouncements(data.announcements);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/announcements", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    const data = await res.json();
    if (res.ok) {
      setAnnouncements(prev => [data.announcement, ...prev]);
      setTitle("");
      setContent("");
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/announcements/${id}`, { method: "DELETE" });
    setAnnouncements(prev => prev.filter(a => a._id !== id));
  };

  const handleLike = async (id: string) => {
    await fetch(`/api/announcements/${id}/like`, { method: "POST" });
    fetchAnnouncements();
  };

  const handleEdit = async (id: string, newTitle: string, newContent: string) => {
    await fetch(`/api/announcements/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle, content: newContent })
    });
    fetchAnnouncements();
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">Announcements</h1>

      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl shadow">
        <input
          type="text"
          placeholder="Title"
          className="w-full p-2 border rounded"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Content"
          className="w-full p-2 border rounded"
          rows={4}
          value={content}
          onChange={e => setContent(e.target.value)}
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {loading ? "Posting..." : "Publish Announcement"}
        </button>
      </form>

      <section className="mt-8 space-y-4">
        {announcements.map((ann: any) => (
          <div key={ann._id} className="bg-white p-4 rounded-xl shadow">
            <h2 className="text-xl font-bold">{ann.title}</h2>
            <p className="text-gray-700 mt-2">{ann.content}</p>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => handleDelete(ann._id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
              <button
                onClick={() => handleLike(ann._id)}
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                Like ({ann.likes || 0})
              </button>
              <button
                onClick={() => {
                  const newTitle = prompt("Edit title", ann.title);
                  const newContent = prompt("Edit content", ann.content);
                  if (newTitle && newContent) {
                    handleEdit(ann._id, newTitle, newContent);
                  }
                }}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
