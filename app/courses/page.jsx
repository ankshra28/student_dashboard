"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  BookOpen,
  Database,
  Code,
  Globe,
} from "lucide-react";

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCourses();
  }, []);

  async function getCourses() {
    const { data, error } = await supabase
      .from("courses")
      .select("*");

    if (error) {
      console.log(error);
    } else {
      setCourses(data);
    }

    setLoading(false);
  }

  const getIcon = (iconName) => {
    switch (iconName?.toLowerCase()) {
      case "database":
        return <Database size={28} />;

      case "code":
        return <Code size={28} />;

      case "bookopen":
        return <BookOpen size={28} />;

      case "globe":
        return <Globe size={28} />;

      default:
        return <BookOpen size={28} />;
    }
  };

  if (loading) {
    return (
      <div className="text-white p-8">
        Loading Courses...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        My Courses
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course, index) => (
          <div
            key={index}
            className="bg-zinc-900 rounded-2xl p-6 border border-white/10 hover:border-purple-500 transition"
          >
            <div className="mb-4 text-purple-500">
              {getIcon(course.icon_name)}
            </div>

            <h2 className="text-2xl font-semibold mb-2">
              {course.title}
            </h2>

            <p className="text-gray-400 mb-4">
              Progress: {course.progress}%
            </p>

            <div className="w-full h-3 bg-zinc-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-purple-600 rounded-full"
                style={{
                  width: `${course.progress}%`,
                }}
              />
            </div>

            <button className="mt-6 w-full bg-purple-600 hover:bg-purple-700 py-2 rounded-lg">
              Continue Learning
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}