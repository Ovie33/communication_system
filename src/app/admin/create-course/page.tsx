"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

export default function CreateCoursePage() {
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [courses, setCourses] = useState([]);

  const fetchCourses = async () => {
    const res = await fetch("/api/courses");
    const data = await res.json();
    setCourses(data);
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/courses", {
      method: "POST",
      body: JSON.stringify({ title, code, description }),
    });
    setTitle("");
    setCode("");
    setDescription("");
    fetchCourses();
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/courses/${id}`, {
      method: "DELETE",
    });
    fetchCourses();
  };

  return (
    <main className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Create Course</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 mb-8 max-w-md">
        <Input
          placeholder="Course Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Input
          placeholder="Course Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <Input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <Button type="submit">Create</Button>
      </form>

      <section>
        <h3 className="text-xl font-medium mb-2">Existing Courses</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {courses.map((course: any) => (
            <Card key={course._id}>
              <CardContent className="p-4">
                <h4 className="font-semibold text-lg">{course.title} ({course.code})</h4>
                <p>{course.description}</p>
                <Button
                  variant="destructive"
                  className="mt-2"
                  onClick={() => handleDelete(course._id)}
                >
                  Delete
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
