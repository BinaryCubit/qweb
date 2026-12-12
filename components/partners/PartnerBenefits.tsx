
import {
    BookOpen,
    Users,
    Monitor,
    BriefcaseBusiness,
    ChartNoAxesCombined,
    Award
  } from "lucide-react";
  
  const benefits = [
    {
      icon: BookOpen,
      title: "Professional Programs",
      description: "Offer structured programs in Excel, Python, BI and Data Analytics."
    },
    {
      icon: Users,
      title: "Training Support",
      description: "Access program implementation and training coordination support."
    },
    {
      icon: Monitor,
      title: "Learning Resources",
      description: "Access program curriculum and approved learning materials."
    },
    {
      icon: BriefcaseBusiness,
      title: "Business Opportunities",
      description: "Expand your centre's educational and training portfolio."
    },
    {
      icon: ChartNoAxesCombined,
      title: "Scalable Model",
      description: "Explore opportunities to grow your training operations."
    },
    {
      icon: Award,
      title: "Quality Standards",
      description: "Follow standardized program delivery and assessment practices."
    }
  ];
  
  export default function PartnerBenefits() {
    return (
      <section className="bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-bold uppercase tracking-widest text-orange-500">
              Partnership Benefits
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-[#1E375A] md:text-4xl">
              Why Partner With Qubinaire?
            </h2>
            <p className="mt-4 text-slate-600">
              Build your training business with a structured
              program implementation framework.
            </p>
          </div>
  
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50">
                  <benefit.icon className="h-7 w-7 text-orange-500" />
                </div>
  
                <h3 className="mt-6 text-xl font-bold text-[#1E375A]">
                  {benefit.title}
                </h3>
  
                <p className="mt-3 leading-7 text-slate-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  