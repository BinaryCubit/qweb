
import type { Course } from "@/data/courses";

export default function FAQ({ course }: { course: Course }) {
  return (
    <section className="py-16">
      <h2 className="text-3xl font-bold text-blue-950">
        Frequently Asked Questions
      </h2>

      <div className="mt-8 space-y-4">
        {course.faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-xl border p-5"
          >
            <summary className="cursor-pointer font-semibold text-blue-950">
              {faq.question}
            </summary>
            <p className="mt-4 leading-7 text-slate-600">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
