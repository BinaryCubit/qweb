
import { ChevronDown } from "lucide-react";
import type { Course } from "@/data/courses";

export default function Curriculum({ course }: { course: Course }) {
  return (
    <section className="py-16">
      <h2 className="text-3xl font-bold text-blue-950">
        Course Curriculum
      </h2>
      <p className="mt-3 text-slate-600">
        Explore the modules and topics covered in this program.
      </p>

      <div className="mt-8 space-y-4">
        {course.modules.map((module, index) => (
          <details
            key={module.title}
            className="group rounded-xl border border-slate-200 bg-white p-5"
            open={index === 0}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-blue-950">
              {module.title}
              <ChevronDown className="transition group-open:rotate-180" />
            </summary>

            <ul className="mt-5 space-y-3 border-t pt-5">
              {module.topics.map((topic) => (
                <li key={topic} className="flex gap-3 text-sm text-slate-600">
                  <span className="text-orange-500">✓</span>
                  {topic}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
