"use client";

import { useRouter } from "next/navigation";
import { ShieldCheck, GraduationCap } from "lucide-react";

export default function HomePage() {
  const router = useRouter();

  const handleLoginClick = (role: string) => {
    router.push(`/login?role=${role}`);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-100 to-blue-50 p-8">
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">
        University Communication System
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-5xl">
        <div
          onClick={() => handleLoginClick("admin")}
          className="cursor-pointer bg-white rounded-2xl shadow-lg hover:shadow-xl transition duration-300 p-6 flex flex-col items-center hover:bg-blue-50"
        >
          <ShieldCheck className="w-16 h-16 text-blue-600 mb-4" />
          <h2 className="text-xl font-semibold text-gray-700">Login as Admin</h2>
        </div>

        <div
          onClick={() => handleLoginClick("student")}
          className="cursor-pointer bg-white rounded-2xl shadow-lg hover:shadow-xl transition duration-300 p-6 flex flex-col items-center hover:bg-green-50"
        >
          <GraduationCap className="w-16 h-16 text-green-600 mb-4" />
          <h2 className="text-xl font-semibold text-gray-700">Login as Student</h2>
        </div>

        <div
          onClick={() => handleLoginClick("lecturer")}
          className="cursor-pointer bg-white rounded-2xl shadow-lg hover:shadow-xl transition duration-300 p-6 flex flex-col items-center hover:bg-yellow-50"
        >
          <GraduationCap className="w-16 h-16 text-yellow-600 mb-4" />
          <h2 className="text-xl font-semibold text-gray-700">Login as Lecturer</h2>
        </div>
      </div>

      <p className="mt-12 text-sm text-gray-500">
        © {new Date().getFullYear()} All rights reserved.
      </p>
    </main>
  );
}
