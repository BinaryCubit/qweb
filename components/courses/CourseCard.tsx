
import Link from "next/link";
import { ArrowRight, Clock, BookOpen, CheckCircle } from "lucide-react";
import type { Course } from "@/data/courses";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-5 flex items-center justify-between">
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
          {course.level}
        </span>
        <span className="text-sm text-slate-500">{course.category}</span>
      </div>

      <h3 className="text-2xl font-bold text-blue-950">
        {course.title}
      </h3>

      <p className="mt-3 min-h-14 text-sm leading-6 text-slate-600">
        {course.description}
      </p>

      <div className="mt-5 flex gap-5 text-sm text-slate-500">
        <span className="flex items-center gap-2">
          <Clock size={16} /> {course.duration}
        </span>
        <span className="flex items-center gap-2">
          <BookOpen size={16} /> {course.modules.length} Modules
        </span>
      </div>

      <div className="mt-6 border-t pt-5">
        <p className="mb-3 text-sm font-semibold">What you will learn</p>
        {course.tools.map((tool) => (
          <div key={tool} className="mb-2 flex items-center gap-2 text-sm text-slate-600">
            <CheckCircle size={15} className="text-green-600" />
            {tool}
          </div>
        ))}
      </div>

      <div className="mt-auto pt-7">
        <p className="text-xs text-slate-500">Program fee (inclusive of GST)</p>
        <p className="mb-5 text-3xl font-bold text-blue-950">
          ₹{course.price.toLocaleString("en-IN")}
        </p>

        <Link
          href={`/online-programs/${course.slug}`}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-950 px-5 py-3 font-semibold text-white hover:bg-orange-500"
        >
          View Program <ArrowRight size={18} />
        </Link>
      </div>
    </article>
  );
}
