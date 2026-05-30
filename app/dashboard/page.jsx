"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  BookOpen,
  BarChart3,
  ClipboardList,
  User,
} from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    courses: 0,
    assignments: 0,
    users: 0,
  });

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    const { count: courseCount } = await supabase
      .from("courses")
      .select("*", { count: "exact", head: true });

    const { count: assignmentCount } = await supabase
      .from("assignments")
      .select("*", { count: "exact", head: true });

    const { count: userCount } = await supabase
      .from("profiles")
      .select("*", { count: "exact", head: true });

    const { data: courseData } = await supabase
      .from("courses")
      .select("*");

    setStats({
      courses: courseCount || 0,
      assignments: assignmentCount || 0,
      users: userCount || 0,
    });

    setCourses(courseData || []);
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      {/* Welcome Card */}
      <div className="bg-gradient-to-r from-purple-800 to-blue-900 p-8 rounded-3xl mb-8">
        <h1 className="text-5xl font-bold">
          Welcome Back 👋
        </h1>

        <p className="text-gray-300 mt-2">
          Continue your learning journey
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <BookOpen size={32} />
          <h3 className="mt-3 text-gray-400">
            Courses
          </h3>
          <p className="text-4xl font-bold">
            {stats.courses}
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <ClipboardList size={32} />
          <h3 className="mt-3 text-gray-400">
            Assignments
          </h3>
          <p className="text-4xl font-bold">
            {stats.assignments}
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <User size={32} />
          <h3 className="mt-3 text-gray-400">
            Users
          </h3>
          <p className="text-4xl font-bold">
            {stats.users}
          </p>
        </div>

      </div>

      {/* Recent Courses */}
      <div className="bg-zinc-900 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <BarChart3 />
          <h2 className="text-2xl font-bold">
            Recent Courses
          </h2>
        </div>

        <div className="space-y-5">
          {courses.map((course, index) => (
            <div
              key={index}
              className="border border-white/10 rounded-xl p-4"
            >
              <div className="flex justify-between mb-2">
                <h3 className="font-semibold">
                  {course.title}
                </h3>

                <span>
                  {course.progress}%
                </span>
              </div>

              <div className="w-full h-3 bg-zinc-700 rounded-full">
                <div
                  className="h-full bg-purple-600 rounded-full"
                  style={{
                    width: `${course.progress}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}