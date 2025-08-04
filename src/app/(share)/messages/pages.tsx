'use client';
import { useEffect, useState } from 'react';

interface Message {
  _id: string;
  sender: string;
  receiver: string;
  text: string;
  createdAt: string;
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [form, setForm] = useState({ receiver: '', text: '' });
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      const parsed = JSON.parse(user);
      setUserEmail(parsed.email);
      fetch(`/api/message?user=${parsed.email}`)
        .then(res => res.json())
        .then(setMessages);
    }
  }, []);

  const handleChange = (e: any) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSend = async (e: any) => {
    e.preventDefault();
    const msg = {
      sender: userEmail,
      receiver: form.receiver,
      text: form.text,
    };
    const res = await fetch('/api/message', {
      method: 'POST',
      body: JSON.stringify(msg),
    });
    const newMsg = await res.json();
    setMessages((prev) => [...prev, newMsg]);
    setForm({ receiver: '', text: '' });
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Messages</h2>
      <form onSubmit={handleSend} className="space-y-3 mb-6">
        <input name="receiver" value={form.receiver} onChange={handleChange} placeholder="Receiver Email" className="w-full p-2 border" />
        <textarea name="text" value={form.text} onChange={handleChange} placeholder="Write a message..." className="w-full p-2 border"></textarea>
        <button className="bg-blue-600 text-white px-4 py-2">Send</button>
      </form>

      <ul className="space-y-3">
        {messages.map((m) => (
          <li key={m._id} className={`p-3 border rounded ${m.sender === userEmail ? 'bg-blue-100' : 'bg-gray-100'}`}>
            <strong>{m.sender === userEmail ? 'You' : m.sender}</strong>: {m.text}
            <div className="text-xs text-gray-500">{new Date(m.createdAt).toLocaleString()}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
