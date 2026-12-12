
import { notFound } from "next/navigation";
import { courses } from "@/data/courses";
import Curriculum from "@/components/courses/Curriculum";
import Projects from "@/components/courses/Projects";
import LearningOutcomes from "@/components/courses/LearningOutcomes";
import FAQ from "@/components/courses/FAQ";
import PricingCard from "@/components/courses/PricingCard";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export function generateStaticParams() {
  return courses.map((course) => ({
    slug: course.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);

  return {
    title: course
      ? `${course.title} | Qubinaire`
      : "Course Not Found | Qubinaire",
    description: course?.description,
  };
}

export default async function CourseDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const course = courses.find((item) => item.slug === slug);

  if (!course) notFound();

  return (
    <>
    <Header/>
      <section className="bg-blue-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <Link href="/online-programs" className="text-sm text-blue-200 hover:text-white">
            ← All Programs
          </Link>

          <div className="mt-10 max-w-3xl">
            <span className="rounded-full bg-orange-500 px-4 py-2 text-xs font-bold">
              {course.level}
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight md:text-6xl">
              {course.title}
            </h1>

            <p className="mt-6 text-xl text-blue-200">
              {course.subtitle}
            </p>

            <p className="mt-5 leading-8 text-blue-100">
              {course.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {course.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-blue-700 px-4 py-2 text-sm"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <section>
              <h2 className="text-3xl font-bold text-blue-950">
                About This Program
              </h2>
              <p className="mt-5 leading-8 text-slate-600">
                {course.description}
              </p>
            </section>

            <LearningOutcomes course={course} />
            <Curriculum course={course} />
            <Projects course={course} />

            <FAQ course={course} />
          </div>

          <aside>
            <PricingCard course={course} />
          </aside>
        </div>
      </section>
      <Footer/>
    </>
  );
}
