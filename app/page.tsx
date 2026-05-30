import Sidebar from "@/components/sidebar";
import HeroCard from "@/components/hero-card";
import CourseCard from "@/components/course-card";
import ActivityCard from "@/components/activity-card";
import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: courses, error } = await supabase
    .from("courses")
    .select("*");

  if (error) {
    return (
      <div className="text-white p-10">
        Failed to load courses
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white grid grid-cols-1 lg:grid-cols-[250px_1fr]">
      <Sidebar />

      <section className="p-6">
        <div className="grid gap-6">
          <HeroCard />

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {courses?.map((course) => (
              <CourseCard
                key={course.id}
                title={course.title}
                progress={course.progress}
                icon_name={course.icon_name}
              />
            ))}
          </div>

          <ActivityCard />
        </div>
      </section>
    </main>
  );
}
