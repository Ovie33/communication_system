"use client";

import Header from "@/app/componets/header";
import Link from "next/link";

export default function StudentDashboard() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <div className="p-6 space-y-6">
        <h1 className="text-3xl font-semibold">Student Dashboard</h1>
        <p className="text-gray-600">View announcements, manage your courses, and message lecturers.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link href="/student/announcements" className="bg-white p-6 rounded-2xl shadow hover:shadow-md">
            <h2 className="text-xl font-bold text-blue-500">View Announcements</h2>
            <p className="text-gray-600">Stay updated with the latest news.</p>
          </Link>

          <Link href="/student/courses" className="bg-white p-6 rounded-2xl shadow hover:shadow-md">
            <h2 className="text-xl font-bold text-green-500">My Courses</h2>
            <p className="text-gray-600">Access your registered courses.</p>
          </Link>

          <Link href="/student/messages" className="bg-white p-6 rounded-2xl shadow hover:shadow-md">
            <h2 className="text-xl font-bold text-purple-500">Messages</h2>
            <p className="text-gray-600">Chat with your lecturers.</p>
          </Link>
        </div>
      </div>
    </main>
  );
}
