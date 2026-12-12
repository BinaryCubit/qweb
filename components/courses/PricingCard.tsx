
import Link from "next/link";
import type { Course } from "@/data/courses";
import { CheckCircle, ShieldCheck } from "lucide-react";

export default function PricingCard({ course }: { course: Course }) {
  return (
    <div className="sticky top-24 rounded-2xl border bg-white p-7 shadow-lg">
      <span className="text-sm font-semibold text-orange-500">
        PROGRAM INVESTMENT
      </span>

      <p className="mt-3 text-4xl font-extrabold text-blue-950">
        ₹{course.price.toLocaleString("en-IN")}
      </p>

      <p className="mt-2 text-sm text-slate-500">
        Inclusive of applicable GST
      </p>

      <div className="my-7 space-y-4 border-y py-6">
        {[
          "Structured course curriculum",
          "Practical project work",
          "Business case studies",
          "Guided learning",
          "Program assessment"
        ].map((item) => (
          <div key={item} className="flex gap-3 text-sm">
            <CheckCircle size={18} className="shrink-0 text-green-600" />
            {item}
          </div>
        ))}
      </div>

      <Link
        href={`/contact?course=${course.slug}`}
        className="block rounded-xl bg-orange-500 px-5 py-4 text-center font-bold text-white hover:bg-orange-600"
      >
        Enquire Now
      </Link>

      <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-500">
        <ShieldCheck size={16} />
        Transparent published program fee
      </div>
    </div>
  );
}
