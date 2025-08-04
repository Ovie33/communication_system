"use client";

import { useEffect, useState, FormEvent } from "react";
import Header from "@/app/componets/header";
import { Trash2, Send, MessageCircle } from "lucide-react";

interface Message {
  _id: string;
  text: string;
  sender: string;
  replies: { _id: string; text: string; sender: string }[];
}

export default function StudentMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [replyText, setReplyText] = useState("");
  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/messages")
      .then((res) => res.json())
      .then((data) => setMessages(data));
  }, []);

  const handleReply = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeReplyId || !replyText.trim()) return;

    const res = await fetch(`/api/messages/${activeReplyId}/reply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: replyText }),
    });

    if (res.ok) {
      const updated = await res.json();
      setMessages((prev) =>
        prev.map((msg) => (msg._id === updated._id ? updated : msg))
      );
      setReplyText("");
      setActiveReplyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/messages/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setMessages((prev) => prev.filter((msg) => msg._id !== id));
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Messages</h1>
        <ul className="space-y-4">
          {messages.map((msg) => (
            <li key={msg._id} className="bg-white p-4 rounded-lg shadow">
              <div className="flex justify-between">
                <p className="text-gray-800">{msg.text}</p>
                <button
                  onClick={() => handleDelete(msg._id)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="mt-2">
                <button
                  onClick={() => setActiveReplyId(msg._id)}
                  className="text-blue-600 text-sm hover:underline flex items-center gap-1"
                >
                  <MessageCircle size={16} /> Reply
                </button>
              </div>

              {activeReplyId === msg._id && (
                <form onSubmit={handleReply} className="mt-2 flex gap-2">
                  <input
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="border px-2 py-1 flex-1 rounded-md"
                    placeholder="Type your reply"
                  />
                  <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded-md">
                    <Send size={16} />
                  </button>
                </form>
              )}

              {msg.replies?.length > 0 && (
                <ul className="mt-2 pl-4 border-l text-sm text-gray-600">
                  {msg.replies.map((r) => (
                    <li key={r._id}>↳ {r.text}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
