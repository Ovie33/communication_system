"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import axios from "axios";
import Sidebar from "@/app/componets/sidebar";
// import Sidebar from "@/components/Sidebar";

interface User {
  id: string;
  name: string;
  email: string;
  role: "lecturer" | "student";
  department?: string;
}

export default function AdminDashboard() {
  const [lecturers, setLecturers] = useState<User[]>([]);
  const [students, setStudents] = useState<User[]>([]);
  const [activeUsers, setActiveUsers] = useState<number>(0);

  useEffect(() => {
    const fetchData = async () => {
      const [lecturerRes, studentRes, activeRes] = await Promise.all([
        axios.get("/api/users?role=lecturer"),
        axios.get("/api/users?role=student"),
        axios.get("/api/users/active"),
      ]);
      setLecturers(lecturerRes.data);
      setStudents(studentRes.data);
      setActiveUsers(activeRes.data.count);
    };
    fetchData();
  }, []);

  const deleteUser = async (id: string, role: string) => {
    await axios.delete(`/api/users/${id}`);
    if (role === "lecturer") {
      setLecturers(prev => prev.filter(u => u.id !== id));
    } else {
      setStudents(prev => prev.filter(u => u.id !== id));
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 min-h-screen p-6 bg-gray-50">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <p className="text-gray-500">Total Lecturers</p>
              <p className="text-2xl font-semibold">{lecturers.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-gray-500">Total Students</p>
              <p className="text-2xl font-semibold">{students.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-gray-500">Active Users</p>
              <p className="text-2xl font-semibold">{activeUsers}</p>
            </CardContent>
          </Card>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Manage Lecturers</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-md shadow">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left">Name</th>
                  <th className="px-4 py-2 text-left">Email</th>
                  <th className="px-4 py-2 text-left">Department</th>
                  <th className="px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {lecturers.map(l => (
                  <tr key={l.id} className="border-b">
                    <td className="px-4 py-2">{l.name}</td>
                    <td className="px-4 py-2">{l.email}</td>
                    <td className="px-4 py-2">{l.department}</td>
                    <td className="px-4 py-2">
                      <Button variant="ghost" onClick={() => deleteUser(l.id, "lecturer")}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4">Manage Students</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-md shadow">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left">Name</th>
                  <th className="px-4 py-2 text-left">Email</th>
                  <th className="px-4 py-2 text-left">Major</th>
                  <th className="px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s.id} className="border-b">
                    <td className="px-4 py-2">{s.name}</td>
                    <td className="px-4 py-2">{s.email}</td>
                    <td className="px-4 py-2">{s.department}</td>
                    <td className="px-4 py-2">
                      <Button variant="ghost" onClick={() => deleteUser(s.id, "student")}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}