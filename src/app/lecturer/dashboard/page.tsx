
"use client";

import Header from "@/app/componets/header";
import Link from "next/link";

export default function LecturerDashboard() {
  return (
    <main className="min-h-screen bg-gray-100">
      <Header />
      <div className="p-6 space-y-6">
        <h1 className="text-3xl font-semibold">Lecturer Dashboard</h1>
        <p className="text-gray-700">Welcome! Use the options below to manage your responsibilities.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link href="/lecturer/announcements" className="bg-white p-6 rounded-2xl shadow hover:shadow-md">
            <h2 className="text-xl font-bold text-blue-600">Create Announcements</h2>
            <p className="text-gray-600">Share updates with your students.</p>
          </Link>

          <Link href="/lecturer/courses" className="bg-white p-6 rounded-2xl shadow hover:shadow-md">
            <h2 className="text-xl font-bold text-green-600">Manage Courses</h2>
            <p className="text-gray-600">Add or update course details.</p>
          </Link>

          <Link href="/lecturer/messages" className="bg-white p-6 rounded-2xl shadow hover:shadow-md">
            <h2 className="text-xl font-bold text-purple-600">Reply to Messages</h2>
            <p className="text-gray-600">Communicate with students.</p>
          </Link>
        </div>
      </div>
    </main>
  );
}
