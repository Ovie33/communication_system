'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', role: 'student', avatar: '' });
  const router = useRouter();

  const handleChange = (e: any) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const res = await fetch('/api/register', {
      method: 'POST',
      body: JSON.stringify(form),
    });
    if (res.ok) router.push('/login');
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Register</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="w-full p-2 border" name="firstName" placeholder="First Name" onChange={handleChange} />
        <input className="w-full p-2 border" name="lastName" placeholder="Last Name" onChange={handleChange} />
        <input className="w-full p-2 border" name="email" placeholder="Email" onChange={handleChange} />
        <input className="w-full p-2 border" name="password" placeholder="Password" type="password" onChange={handleChange} />
        <input className="w-full p-2 border" name="avatar" placeholder="Avatar URL" onChange={handleChange} />
        <select className="w-full p-2 border" name="role" onChange={handleChange}>
          <option value="student">Student</option>
          <option value="lecturer">Lecturer</option>
          <option value="admin">Admin</option>
        </select>
        <button className="w-full bg-blue-600 text-white py-2">Register</button>
      </form>
    </div>
  );
}
