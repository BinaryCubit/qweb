
import { FolderKanban } from "lucide-react";
import type { Course } from "@/data/courses";

export default function Projects({ course }: { course: Course }) {
  return (
    <section className="rounded-2xl bg-blue-950 px-8 py-12 text-white">
      <div className="flex items-center gap-3">
        <FolderKanban className="h-8 w-8 text-orange-400" />
        <h2 className="text-3xl font-bold">Practical Projects</h2>
      </div>

      <p className="mt-4 text-blue-200">
        Apply your knowledge through hands-on projects and
        business case studies.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {course.projects.map((project, index) => (
          <div key={project} className="rounded-xl bg-white/10 p-5">
            <span className="text-sm font-semibold text-orange-400">
              PROJECT {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 font-semibold">{project}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
