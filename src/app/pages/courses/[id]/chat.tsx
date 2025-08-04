// "use client";

// import { useEffect, useState } from 'react';
// import axios from 'axios';
// import { Input } from '@/components/ui/input';
// import { Button } from '@/components/ui/button';
// import { useParams } from 'next/navigation';

// interface Message {
//   _id: string;
//   senderId: string;
//   receiverId: string;
//   content: string;
//   timestamp: string;
// }

// export default function CourseChat() {
//   const { id } = useParams();
//   const currentUserId = "user1"; 
//   const lecturerId = "user2"; 
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [newMessage, setNewMessage] = useState('');

//   useEffect(() => {
//     const fetchMessages = async () => {
//       const res = await axios.get(`/api/messages?userId=${currentUserId}&peerId=${lecturerId}`);
//       setMessages(res.data);
//     };
//     fetchMessages();
//   }, []);

//   const sendMessage = async () => {
//     if (!newMessage.trim()) return;
//     const res = await axios.post('/api/messages', {
//       senderId: currentUserId,
//       receiverId: lecturerId,
//       content: newMessage,
//     });
//     setMessages(prev => [...prev, res.data]);
//     setNewMessage('');
//   };

//   return (
//     <main className="max-w-3xl mx-auto p-6">
//       <h1 className="text-2xl font-bold mb-4">Introduction to Programming</h1>
//       <p className="text-gray-600 mb-6">Dr. Blessing</p>
//       <div className="space-y-4 mb-4">
//         {messages.map(msg => (
//           <div
//             key={msg._id}
//             className={`max-w-lg px-4 py-2 rounded-xl ${msg.senderId === currentUserId ? 'bg-green-200 self-end ml-auto' : 'bg-gray-100'}`}
//           >
//             <p>{msg.content}</p>
//           </div>
//         ))}
//       </div>
//       <div className="flex gap-2">
//         <Input
//           placeholder="Write a message"
//           value={newMessage}
//           onChange={e => setNewMessage(e.target.value)}
//         />
//         <Button onClick={sendMessage}>Send</Button>
//       </div>
//     </main>
//   );
// }


"use client";

import { useEffect, useState } from 'react';
import axios from 'axios';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useParams } from 'next/navigation';

interface Message {
  _id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
}

export default function CourseChat() {
  const { id } = useParams(); 
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setCurrentUserId(user._id);
    }
  }, []);

  useEffect(() => {
    if (!currentUserId || !id) return;

    const fetchMessages = async () => {
      const res = await axios.get(`/api/messages?userId=${currentUserId}&peerId=${id}`);
      setMessages(res.data);
    };

    fetchMessages();
  }, [currentUserId, id]);

  const sendMessage = async () => {
    if (!newMessage.trim() || !currentUserId || !id) return;

    const res = await axios.post('/api/messages', {
      senderId: currentUserId,
      receiverId: id,
      content: newMessage,
    });

    setMessages(prev => [...prev, res.data]);
    setNewMessage('');
  };

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Introduction to Programming</h1>
      <p className="text-gray-600 mb-6">Dr. Blessing</p>
      <div className="space-y-4 mb-4">
        {messages.map(msg => (
          <div
            key={msg._id}
            className={`max-w-lg px-4 py-2 rounded-xl ${
              msg.senderId === currentUserId ? 'bg-green-200 self-end ml-auto' : 'bg-gray-100'
            }`}
          >
            <p>{msg.content}</p>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <Input
          placeholder="Write a message"
          value={newMessage}
          onChange={e => setNewMessage(e.target.value)}
        />
        <Button onClick={sendMessage}>Send</Button>
      </div>
    </main>
  );
}
