"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AnalyticsPage() {
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    courses: 0,
    attendance: 0,
    assignments: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  async function fetchAnalytics() {
    try {
      const { count: students } = await supabase
        .from("students")
        .select("*", { count: "exact", head: true });

      const { count: teachers } = await supabase
        .from("teachers")
        .select("*", { count: "exact", head: true });

      const { count: courses } = await supabase
        .from("courses")
        .select("*", { count: "exact", head: true });

      const { count: assignments } = await supabase
        .from("assignments")
        .select("*", { count: "exact", head: true });

      const { data: attendanceData } = await supabase
        .from("attendance")
        .select("status");

      let percentage = 0;

      if (attendanceData?.length > 0) {
        const present = attendanceData.filter(
          (a) => a.status === "Present"
        ).length;

        percentage = Math.round(
          (present / attendanceData.length) * 100
        );
      }

      setStats({
        students: students || 0,
        teachers: teachers || 0,
        courses: courses || 0,
        assignments: assignments || 0,
        attendance: percentage,
      });

      setLoading(false);
    } catch (err) {
      console.log(err);
    }
  }

  if (loading) {
    return (
      <div className="p-10 text-white">
        Loading Analytics...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        Analytics Dashboard
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-gray-400">
            Total Students
          </h2>
          <p className="text-4xl font-bold mt-2">
            {stats.students}
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-gray-400">
            Total Teachers
          </h2>
          <p className="text-4xl font-bold mt-2">
            {stats.teachers}
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-gray-400">
            Total Courses
          </h2>
          <p className="text-4xl font-bold mt-2">
            {stats.courses}
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-gray-400">
            Assignments
          </h2>
          <p className="text-4xl font-bold mt-2">
            {stats.assignments}
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl">
          <h2 className="text-gray-400">
            Attendance Rate
          </h2>
          <p className="text-4xl font-bold mt-2 text-green-500">
            {stats.attendance}%
          </p>
        </div>

      </div>
    </div>
  );
}