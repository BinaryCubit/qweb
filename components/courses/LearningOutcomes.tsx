
import { Target } from "lucide-react";
import type { Course } from "@/data/courses";

export default function LearningOutcomes({
  course
}: {
  course: Course
}) {
  return (
    <section className="py-16">
      <h2 className="flex items-center gap-3 text-3xl font-bold text-blue-950">
        <Target className="text-orange-500" />
        Learning Outcomes
      </h2>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {course.outcomes.map((outcome) => (
          <div key={outcome} className="flex gap-3 rounded-xl bg-slate-50 p-5">
            <span className="font-bold text-green-600">✓</span>
            <p className="text-slate-700">{outcome}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
