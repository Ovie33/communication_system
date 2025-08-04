
"use client";
import { useEffect, useState } from 'react';

interface User {
  firstName: string;
  avatar: string;
}

export default function Header() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem('user');
    if (loggedInUser) setUser(JSON.parse(loggedInUser));
  }, []);

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-blue-600 text-white">
      <h1 className="text-2xl font-bold">University Comms</h1>
      {user && (
        <div className="flex items-center space-x-3">
          <img src={user.avatar} alt="avatar" className="w-10 h-10 rounded-full" />
          <span>{user.firstName}</span>
        </div>
      )}
    </header>
  );
}
