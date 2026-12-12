
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  GraduationCap,
  Handshake,
  TrendingUp
} from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "Expand Your Centre",
    description: "Introduce structured professional training programs."
  },
  {
    icon: GraduationCap,
    title: "Industry-Oriented Programs",
    description: "Offer Excel, Python, BI and Data Analytics courses."
  },
  {
    icon: Handshake,
    title: "Implementation Support",
    description: "Collaborate through Qubinaire's partner ecosystem."
  },
  {
    icon: TrendingUp,
    title: "Business Growth",
    description: "Explore new training and education opportunities."
  }
];

export default function PartnerHero() {
  return (
    <section className="relative overflow-hidden bg-[#1E375A] px-6 py-20 text-white md:py-28">
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="rounded-full border border-orange-400/40 bg-orange-500/10 px-4 py-2 text-sm font-semibold text-orange-300">
              QUBINAIRE PARTNER NETWORK
            </span>

            <h1 className="mt-8 text-4xl font-extrabold leading-tight md:text-6xl">
              Become a
              <span className="block text-orange-400">
                Qubinaire Partner
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-blue-100">
              Grow your training business with industry-oriented
              technology and analytics programs. Partner with
              Qubinaire and expand your educational offerings.
            </p>

            <Link
              href="#partner-registration"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-orange-500 px-7 py-4 font-bold text-white transition hover:bg-orange-600"
            >
              Register as Partner
              <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
              >
                <feature.icon className="h-9 w-9 text-orange-400" />
                <h3 className="mt-5 font-bold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-blue-200">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
