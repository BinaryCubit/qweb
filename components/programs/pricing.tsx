
"use client";

import React from "react";
import {
  GraduationCap,
  BriefcaseBusiness,
  Crown,
  CheckCircle2,
  Info,
  FileText,
  Laptop,
  Users,
  Building2,
  Award,
  Headset,
  ArrowRight,
  ShieldCheck,
  Code2,
} from "lucide-react";

/* =========================================
   TYPES
========================================= */

type ProgramColor = "blue" | "green" | "purple";

type SkillProgram = {
  id: "skill" | "job";
  title: string;
  price: string;
  color: ProgramColor;
  icon: React.ElementType;
  features: string[];
  note: {
    title: string;
    description: string;
  };
  popular?: boolean;
};

type HTDProgram = {
  id: "htd";
  title: string;
  price: string;
  color: ProgramColor;
  icon: React.ElementType;
  steps: {
    number: string;
    title: string;
    description: string;
    icon: React.ElementType;
  }[];
};

type Program = SkillProgram | HTDProgram;

/* =========================================
   PROGRAM DATA
========================================= */

const programs: Program[] = [
  {
    id: "skill",
    title: "Skill Development Program",
    price: "₹30,000",
    color: "blue",
    icon: GraduationCap,
    features: [
      "Focused on Upskilling / Reskilling",
      "Industry-Relevant IT & Data Skills",
      "Hands-on Training with Real Projects",
      "Certificate from Qubinaire",
    ],
    note: {
      title: "This is a Pure Upskilling Program.",
      description: "No Job / Placement Provision.",
    },
  },
  {
    id: "job",
    title: "Job Guarantee Program",
    price: "₹50,000",
    color: "green",
    icon: BriefcaseBusiness,
    popular: true,
    features: [
      "100% Job Guarantee",
      "We will continuously present you to multiple companies until you get placed.",
      "Minimum Package: ₹3 – 4 LPA",
      "Industry-Ready Training & Interview Preparation",
      "Qubinaire Certification",
    ],
    note: {
      title: "Guarantee Means:",
      description:
        "We will keep you in the placement process with multiple companies until you get a job.",
    },
  },
  {
    id: "htd",
    title: "Higher Train-Deploy Program (HTD)",
    price: "₹80,000",
    color: "purple",
    icon: Crown,
    steps: [
      {
        number: "1",
        title: "Offer Letter First",
        description:
          "Receive an Offer Letter from our Hiring Partners before starting the training.",
        icon: FileText,
      },
      {
        number: "2",
        title: "Training",
        description:
          "Industry-focused, hands-on training with real projects under Qubinaire.",
        icon: Laptop,
      },
      {
        number: "3",
        title: "Deployment (Job)",
        description:
          "Get deployed to the hiring company as per the offer letter after successful training.",
        icon: Users,
      },
    ],
  },
];

/* =========================================
   BENEFITS
========================================= */

const benefits = [
  {
    title: "Industry Aligned Curriculum",
    icon: Building2,
  },
  {
    title: "Live + Practical Training",
    icon: Laptop,
  },
  {
    title: "Expert Mentorship",
    icon: Users,
  },
  {
    title: "Qubinaire Certification",
    icon: Award,
  },
  {
    title: "Career Support",
    icon: BriefcaseBusiness,
  },
];

/* =========================================
   COLOR CONFIGURATION
========================================= */

const colorStyles = {
  blue: {
    header: "bg-[#103D78]",
    border: "border-[#2876BA]",
    icon: "bg-[#1678D0]",
    check: "text-[#0877D1]",
    note: "bg-[#E5F1FC]",
    title: "text-[#103D78]",
    shadow: "shadow-blue-100",
  },
  green: {
    header: "bg-[#087344]",
    border: "border-[#26975B]",
    icon: "bg-[#078B45]",
    check: "text-[#079642]",
    note: "bg-[#E9F9D5]",
    title: "text-[#087344]",
    shadow: "shadow-green-100",
  },
  purple: {
    header: "bg-[#5818A3]",
    border: "border-[#8B51BA]",
    icon: "bg-[#6C22BA]",
    check: "text-[#6923A6]",
    note: "bg-[#F6EAFE]",
    title: "text-[#5818A3]",
    shadow: "shadow-purple-100",
  },
};

/* =========================================
   PROGRAM CARD
========================================= */

function ProgramCard({ program }: { program: Program }) {
  const style = colorStyles[program.color];
  const Icon = program.icon;

  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden rounded-[24px] border-2 bg-white shadow-md ${style.border} ${style.shadow}`}
    >
      {/* HEADER */}

      <div
        className={`relative flex min-h-[135px] items-center gap-4 px-5 pb-9 pt-6 text-white ${style.header}`}
      >
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/15">
          <Icon size={35} strokeWidth={2.2} />
        </div>

        <h2 className="text-xl font-extrabold leading-tight">
          {program.title}
        </h2>

        {"popular" in program && program.popular && (
          <span className="absolute right-3 top-2 rounded-full bg-yellow-400 px-3 py-1 text-[10px] font-black text-slate-900">
            MOST POPULAR
          </span>
        )}
      </div>

      {/* PRICE */}

      <div className="relative z-10 -mt-7 flex justify-center">
        <div className="rounded-2xl bg-gradient-to-b from-yellow-300 to-yellow-500 px-8 py-2 shadow-md">
          <span className="text-3xl font-black tracking-tight text-black">
            {program.price}
          </span>
        </div>
      </div>

      {/* CONTENT */}

      <div className="flex flex-1 flex-col px-5 pb-5 pt-5">
        {program.id !== "htd" ? (
          <>
            {/* FEATURE LIST */}

            <div className="flex-1">
              {program.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 border-b border-slate-200 py-3"
                >
                  <CheckCircle2
                    className={`mt-0.5 h-6 w-6 shrink-0 ${style.check}`}
                    fill="currentColor"
                    stroke="white"
                  />

                  <p className="text-sm font-semibold leading-5 text-slate-800">
                    {feature}
                  </p>
                </div>
              ))}
            </div>

            {/* NOTE */}

            <div className={`mt-5 rounded-2xl p-4 ${style.note}`}>
              <div className="flex items-start gap-3">
                <Info
                  className={`mt-1 h-7 w-7 shrink-0 ${style.title}`}
                />

                <div>
                  <h3 className="font-extrabold text-slate-900">
                    {program.note.title}
                  </h3>

                  <p className="mt-1 text-sm leading-5 text-slate-700">
                    {program.note.description}
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          /* HTD STEPS */

          <div className="flex flex-1 flex-col gap-4 pt-1">
            {program.steps.map((step, index) => {
              const StepIcon = step.icon;

              return (
                <div key={step.number}>
                  <div className="rounded-2xl border border-purple-200 bg-[#FBF4FF] p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center text-purple-800">
                        <StepIcon size={34} />
                      </div>

                      <div>
                        <h3 className="font-extrabold text-purple-950">
                          {step.number}. {step.title}
                        </h3>

                        <p className="mt-1 text-sm leading-5 text-slate-800">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {index !== program.steps.length - 1 && (
                    <div className="flex justify-center py-1">
                      <ArrowRight
                        className="rotate-90 text-purple-800"
                        size={25}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================
   BENEFIT ITEM
========================================= */

function BenefitItem({
  title,
  icon: Icon,
}: {
  title: string;
  icon: React.ElementType;
}) {
  return (
    <div className="flex items-center gap-3 border-slate-300 px-2 py-2 md:border-r last:border-none">
      <Icon className="h-9 w-9 shrink-0 text-[#102F67]" />

      <span className="text-xs font-extrabold leading-4 text-slate-900 sm:text-sm">
        {title}
      </span>
    </div>
  );
}

/* =========================================
   MAIN PAGE
========================================= */

export default function PricingComparisonPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F4F9FE] text-slate-900">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto max-w-[1500px] px-5 pb-8 pt-7">

          {/* BRAND LOGO */}

          {/* <div className="relative z-10 mb-6 flex items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#103D78] text-white">
                <Code2 size={38} />
              </div>

              <div>
                <h2 className="text-3xl font-black tracking-tight text-[#1762A0]">
                  Qubinaire
                </h2>

                <p className="text-xs font-extrabold tracking-widest text-[#17375B]">
                  SERVICES PVT LTD
                </p>
              </div>
            </div>
          </div> */}

          {/* HERO TEXT */}

          <div className="relative z-10 max-w-4xl">
            <h1 className="text-4xl font-black leading-tight tracking-tight text-[#10234F] sm:text-5xl lg:text-6xl">
              Career Programs for
            </h1>

            <div className="mt-2 inline-block -skew-x-3 rounded-xl bg-gradient-to-r from-[#103D78] to-[#2585DC] px-5 py-2">
              <h2 className="skew-x-3 text-3xl font-black italic text-white sm:text-4xl lg:text-5xl">
                IT & Data Professionals
              </h2>
            </div>

            <p className="mt-5 text-sm font-semibold text-[#10234F] sm:text-xl">
              Industry-Ready Skills
              <span className="mx-3 text-blue-600">|</span>
              Real Training
              <span className="mx-3 text-blue-600">|</span>
              Assured Career Path
            </p>
          </div>

          {/* PROFESSIONAL IMAGE */}

          <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-[36%] lg:block">
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-white via-white/20 to-transparent" />

            <img
              src="/images/career-professional.png"
              alt="IT professional"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* =====================================
          THREE PROGRAM CARDS
      ===================================== */}

      <section className="mx-auto max-w-[1500px] px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-5 lg:grid-cols-3">
          {programs.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </section>

      {/* =====================================
          BENEFITS STRIP
      ===================================== */}

      <section className="mx-auto max-w-[1500px] px-4 pb-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#E5F1FC] p-4 md:grid-cols-5">
          {benefits.map((benefit) => (
            <BenefitItem
              key={benefit.title}
              title={benefit.title}
              icon={benefit.icon}
            />
          ))}
        </div>
      </section>

      {/* =====================================
          CTA SECTION
      ===================================== */}

      <section className="mx-auto max-w-[1500px] px-4 pb-7 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-5 rounded-2xl bg-white p-5 shadow-sm md:flex-row">

          <a
            href="/apply"
            className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#087B9A] to-[#3921C7] px-7 py-4 text-center text-lg font-black text-white shadow-lg transition hover:scale-[1.02] md:w-auto"
          >
            <span>
              Join Qubinaire
              <br />
              Career Programs
            </span>

            <ArrowRight size={27} />
          </a>

          <div className="hidden h-14 w-1 bg-[#10234F] md:block" />

          <div className="flex-1">
            <h3 className="text-center text-lg font-extrabold text-[#10234F] md:text-left md:text-xl">
              Choose the program that fits your goal –
            </h3>

            <div className="mt-2 rounded-full bg-yellow-300 px-4 py-2 text-center text-sm font-black italic text-slate-950 sm:text-lg">
              Upskill, Get a Guaranteed Job, or Get Trained & Deployed.
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          TERMS AND CONDITIONS
      ===================================== */}

      <section className="mx-auto max-w-[1500px] px-5 pb-6">
        <div className="flex items-center justify-center gap-4">
          <div className="h-[2px] flex-1 bg-[#8F1D3B]" />

          <span className="rounded-full bg-[#991B3B] px-6 py-2 text-sm font-black italic text-white sm:text-lg">
            *Terms & Conditions Apply
          </span>

          <div className="h-[2px] flex-1 bg-[#8F1D3B]" />
        </div>
      </section>

      {/* =====================================
          FOOTER
      ===================================== */}

      {/* <footer className="bg-[#10234F] px-5 py-5 text-center text-white">
        <p className="text-sm font-bold">
          Qubinaire Services Pvt. Ltd.
        </p>

        <p className="mt-1 text-xs text-blue-200">
          Learn Skills. Get Placed. Build Futures.
        </p>

        <p className="mt-2 text-xs text-blue-200">
          Website: www.qubinaire.co.in
        </p>
      </footer> */}
    </main>
  );
}
