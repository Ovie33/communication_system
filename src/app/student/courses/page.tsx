"use client";
import Header from "@/app/componets/header";
import { useEffect, useState } from "react";

export default function StudentCoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    const fetchCourses = async () => {
      const res = await fetch("/api/courses");
      const data = await res.json();
      setCourses(data);
    };
    fetchCourses();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100">
      <Header />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Your Courses</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course._id}
              className="bg-white p-4 rounded shadow hover:shadow-md transition"
            >
              <h2 className="text-xl font-semibold">{course.title}</h2>
              <p className="text-gray-700 mt-2">{course.description}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
