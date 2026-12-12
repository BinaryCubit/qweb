
import Link from "next/link";
import CourseCard from "@/components/courses/CourseCard";
import { courses } from "@/data/courses";
import {
  BarChart3,
  BriefcaseBusiness,
  GraduationCap,
  Laptop,
  Target
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
    <Header/>
      <section className="bg-blue-950 px-6 py-24 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="font-semibold uppercase tracking-widest text-orange-400">
              Qubinaire Learning Programs
            </span>

            <h1 className="mt-6 text-5xl font-extrabold leading-tight md:text-6xl">
              Build Skills.
              <span className="block text-orange-400">
                Build Your Future.
              </span>
            </h1>

            <p className="mt-6 max-w-xl leading-8 text-blue-100">
              Learn Excel, Python, Business Intelligence and
              Data Analytics through structured programs,
              practical projects and real-world case studies.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/courses"
                className="rounded-xl bg-orange-500 px-7 py-4 font-bold text-white hover:bg-orange-600"
              >
                Explore Programs →
              </Link>

              <Link
                href="/contact"
                className="rounded-xl border border-white px-7 py-4 font-semibold hover:bg-white hover:text-blue-950"
              >
                Contact Admissions
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Laptop, title: "Practical Learning", desc: "Hands-on skills" },
              { icon: BarChart3, title: "Data Analytics", desc: "Industry tools" },
              { icon: Target, title: "Business Projects", desc: "Real-world cases" },
              { icon: GraduationCap, title: "Structured Programs", desc: "Guided learning" }
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-blue-800 bg-white/10 p-6">
                <item.icon className="h-9 w-9 text-orange-400" />
                <h3 className="mt-5 font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-blue-200">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-orange-50 px-6 py-12">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="text-2xl font-bold text-blue-950">
            Choose the Right Learning Path
          </h2>
          <p className="mt-2 text-slate-600">
            Three structured programs designed for different skill levels.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-bold text-orange-500">OUR PROGRAMS</span>
              <h2 className="mt-3 text-4xl font-extrabold text-blue-950">
                Explore Our Courses
              </h2>
            </div>

            <Link href="/courses" className="font-semibold text-blue-900">
              View All Programs →
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-blue-950 px-8 py-14 text-center text-white">
          <BriefcaseBusiness className="mx-auto h-12 w-12 text-orange-400" />
          <h2 className="mt-5 text-3xl font-bold">
            Start Your Learning Journey
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-blue-200">
            Explore our programs and connect with the Qubinaire
            admissions team to find the right learning path.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-xl bg-orange-500 px-8 py-4 font-bold"
          >
            Enquire Now
          </Link>
        </div>
      </section>
      <Footer/>
    </>
  );
}
