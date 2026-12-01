
"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Building2,
  CheckCircle2,
  Code2,
  Database,
  GraduationCap,
  Globe,
  Layers3,
  Laptop,
  MessageSquare,
  MonitorSmartphone,
  ShieldCheck,
  Smartphone,
  Workflow,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const products = [
  {
    title: "ERP Solutions",
    subtitle: "Enterprise Resource Planning",
    description:
      "Manage business operations, employees, resources, workflows and organizational processes through a centralized platform.",
    icon: Building2,
    features: [
      "Business Operations Management",
      "Employee Management",
      "Workflow Automation",
      "Reports & Analytics",
    ],
    color: "from-blue-500/20 to-cyan-500/10",
  },
  {
    title: "CRM Solutions",
    subtitle: "Customer Relationship Management",
    description:
      "Manage leads, customer relationships, sales pipelines, communication and business opportunities efficiently.",
    icon: MessageSquare,
    features: [
      "Lead Management",
      "Sales Pipeline",
      "Customer Database",
      "Follow-up Management",
    ],
    color: "from-orange-500/20 to-amber-500/10",
  },
  {
    title: "LMS Solutions",
    subtitle: "Learning Management System",
    description:
      "Manage digital learning, courses, students, assessments, instructors and learning analytics in one platform.",
    icon: GraduationCap,
    features: [
      "Course Management",
      "Student Management",
      "Online Assessments",
      "Progress Tracking",
    ],
    color: "from-purple-500/20 to-pink-500/10",
  },
];

const services = [
  {
    title: "Website Development",
    description:
      "Modern, responsive and SEO-friendly websites designed to strengthen your digital presence and grow your business.",
    icon: Globe,
    features: [
      "Business Websites",
      "Corporate Websites",
      "E-Commerce Platforms",
      "Landing Pages",
    ],
  },
  {
    title: "Mobile Application Development",
    description:
      "Build intuitive and scalable mobile applications that deliver seamless experiences across mobile devices.",
    icon: Smartphone,
    features: [
      "Android Applications",
      "iOS Applications",
      "Cross-Platform Apps",
      "API Integrations",
    ],
  },
  {
    title: "Admin Panels & Dashboards",
    description:
      "Powerful administrative interfaces for managing users, business data, operations and analytics.",
    icon: BarChart3,
    features: [
      "Admin Dashboards",
      "Role-Based Access",
      "Reports & Analytics",
      "Data Management",
    ],
  },
  {
    title: "Custom Software Development",
    description:
      "Tailored software applications built around your business requirements, operational workflows and objectives.",
    icon: Code2,
    features: [
      "Custom Web Applications",
      "Business Automation",
      "REST APIs",
      "Third-Party Integrations",
    ],
  },
];

const technologies = [
  { name: "Next.js", category: "Frontend" },
  { name: "React.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Shadcn UI", category: "UI Framework" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MySQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Prisma", category: "ORM" },
  { name: "React Native", category: "Mobile" },
  { name: "AWS", category: "Cloud" },
];

const process = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We understand your business, goals, requirements and challenges.",
    icon: BrainCircuit,
  },
  {
    number: "02",
    title: "UI/UX Design",
    description:
      "We design intuitive user interfaces and seamless user experiences.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Development",
    description:
      "We build scalable, secure and high-performance digital solutions.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Testing",
    description:
      "We validate quality, functionality, usability and performance.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "Deployment",
    description:
      "We deploy your application and provide support and maintenance.",
    icon: Zap,
  },
];

const industries = [
  "Education & EdTech",
  "Healthcare",
  "Retail & E-Commerce",
  "Manufacturing",
  "Finance & BFSI",
  "Professional Services",
  "Startups & SMEs",
  "Enterprise Organizations",
];

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function ProductsServicesPage() {
  return (<>
    <Header/>
    <main className="min-h-screen overflow-hidden bg-background">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#1E375A] text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1E375A] via-[#1E375A] to-blue-950" />

        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 md:px-12 lg:grid-cols-2 lg:py-32">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.7 }}
          >
            <Badge className="mb-6 border-orange-400/30 bg-orange-500/10 text-orange-300">
              Qubinaire Digital Solutions
            </Badge>

            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Digital Products.
              <span className="block text-orange-400">
                Smart Solutions.
              </span>
              Scalable Growth.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              We build intelligent digital products and custom software
              solutions that help businesses streamline operations,
              automate workflows and scale faster.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-orange-500 text-white hover:bg-orange-600"
                onClick={() =>
                  document
                    .getElementById("products")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Explore Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Discuss Your Project
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-400" />
                Scalable Solutions
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-400" />
                Modern Technologies
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-orange-400" />
                Custom Development
              </div>
            </div>
          </motion.div>

          {/* HERO VISUAL */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur-xl">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">
                    Digital Ecosystem
                  </p>
                  <h3 className="text-xl font-semibold">
                    Business Solutions
                  </h3>
                </div>

                <div className="rounded-xl bg-orange-500/20 p-3">
                  <Laptop className="h-6 w-6 text-orange-400" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    icon: Building2,
                    name: "ERP",
                    desc: "Enterprise Management",
                  },
                  {
                    icon: MessageSquare,
                    name: "CRM",
                    desc: "Customer Management",
                  },
                  {
                    icon: GraduationCap,
                    name: "LMS",
                    desc: "Digital Learning",
                  },
                  {
                    icon: MonitorSmartphone,
                    name: "Apps",
                    desc: "Digital Applications",
                  },
                ].map((item, index) => (
                  <div
                    key={item.name}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-orange-400/40 hover:bg-white/[0.08]"
                  >
                    <div className="mb-4 inline-flex rounded-xl bg-orange-500/10 p-3">
                      <item.icon className="h-6 w-6 text-orange-400" />
                    </div>

                    <h4 className="font-semibold">{item.name}</h4>
                    <p className="mt-1 text-sm text-slate-400">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-gradient-to-r from-orange-500/10 to-blue-500/10 p-5">
                <div className="flex items-center gap-3">
                  <Workflow className="h-6 w-6 text-orange-400" />
                  <div>
                    <h4 className="font-semibold">
                      Connected Digital Ecosystem
                    </h4>
                    <p className="text-sm text-slate-400">
                      Products, services and integrations
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="mx-auto mb-16 max-w-3xl text-center"
          >
            <Badge variant="secondary" className="mb-4">
              Our Products
            </Badge>

            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
              Software Products Built for{" "}
              <span className="text-orange-500">
                Business Growth
              </span>
            </h2>

            <p className="mt-5 text-muted-foreground">
              Powerful digital platforms designed to simplify operations,
              improve productivity and empower organizations.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <motion.div
                key={product.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.15 }}
              >
                <Card className="group h-full overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <div
                    className={`bg-gradient-to-br ${product.color} p-8`}
                  >
                    <product.icon className="h-12 w-12 text-[#1E375A]" />
                    <h3 className="mt-6 text-2xl font-bold">
                      {product.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-muted-foreground">
                      {product.subtitle}
                    </p>
                  </div>

                  <CardContent className="p-8">
                    <p className="leading-7 text-muted-foreground">
                      {product.description}
                    </p>

                    <div className="mt-6 space-y-3">
                      {product.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-3 text-sm"
                        >
                          <CheckCircle2 className="h-4 w-4 text-orange-500" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <Button
                      variant="outline"
                      className="mt-8 w-full group-hover:border-orange-500 group-hover:text-orange-500"
                      onClick={() =>
                        document
                          .getElementById("contact")
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                    >
                      Request a Demo
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-muted/40 py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mb-16 max-w-3xl">
            <Badge variant="secondary" className="mb-4">
              Our Services
            </Badge>

            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
              Custom Software{" "}
              <span className="text-orange-500">
                Development Services
              </span>
            </h2>

            <p className="mt-5 text-muted-foreground">
              We turn business ideas into digital experiences through
              innovative engineering, modern architecture and customized
              software development.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <CardContent className="p-8 md:p-10">
                    <div className="mb-6 inline-flex rounded-2xl bg-orange-500/10 p-4">
                      <service.icon className="h-8 w-8 text-orange-500" />
                    </div>

                    <h3 className="text-2xl font-bold">
                      {service.title}
                    </h3>

                    <p className="mt-4 leading-7 text-muted-foreground">
                      {service.description}
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-3">
                      {service.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-start gap-2 text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY STACK */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <Badge variant="secondary" className="mb-4">
              Technology Stack
            </Badge>

            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
              Built Using{" "}
              <span className="text-orange-500">
                Modern Technologies
              </span>
            </h2>

            <p className="mt-5 text-muted-foreground">
              We use modern, reliable and scalable technologies to
              develop high-performance digital products.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.04 }}
              >
                <Card className="rounded-2xl transition hover:border-orange-500/50 hover:shadow-md">
                  <CardContent className="flex items-center gap-4 p-5">
                    <div className="rounded-xl bg-orange-500/10 p-3">
                      <Code2 className="h-5 w-5 text-orange-500" />
                    </div>

                    <div>
                      <h3 className="font-semibold">{tech.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {tech.category}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PROCESS */}
      <section className="bg-[#1E375A] py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <Badge className="border-white/10 bg-white/10 text-white">
              Our Process
            </Badge>

            <h2 className="mt-5 text-3xl font-bold md:text-5xl">
              From Idea to{" "}
              <span className="text-orange-400">
                Digital Product
              </span>
            </h2>

            <p className="mt-5 text-slate-300">
              Our development process ensures quality, transparency,
              scalability and successful project delivery.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
            {process.map((step, index) => (
              <motion.div
                key={step.number}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:bg-white/[0.08]">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-orange-400">
                      {step.number}
                    </span>

                    <step.icon className="h-7 w-7 text-orange-400" />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <Badge variant="secondary" className="mb-4">
              Industries
            </Badge>

            <h2 className="text-3xl font-bold md:text-5xl">
              Solutions Across{" "}
              <span className="text-orange-500">
                Multiple Industries
              </span>
            </h2>

            <p className="mt-5 text-muted-foreground">
              Our software solutions support businesses across diverse
              sectors and organizational needs.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, index) => (
              <motion.div
                key={industry}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-center gap-4 rounded-2xl border bg-card p-6 transition hover:border-orange-500/50 hover:shadow-lg">
                  <div className="rounded-xl bg-orange-500/10 p-3">
                    <Building2 className="h-5 w-5 text-orange-500" />
                  </div>

                  <span className="font-medium">{industry}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="px-6 pb-24 md:px-12">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1E375A] to-blue-950 px-8 py-16 text-center text-white md:px-16 md:py-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <Badge className="border-white/10 bg-white/10 text-white">
              Let's Build Something Great
            </Badge>

            <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-bold md:text-6xl">
              Have a Business Idea?
              <span className="block text-orange-400">
                Let's Build It.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              From business websites to enterprise applications,
              Qubinaire helps you turn ideas into scalable digital
              solutions.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className="bg-orange-500 text-white hover:bg-orange-600"
                onClick={() =>
                  window.open(
                    "mailto:bd@qubinaire.co.in?subject=Software%20Development%20Inquiry",
                    "_blank"
                  )
                }
              >
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

             
            </div>
          </motion.div>
        </div>
      </section>
    </main>
    <Footer/>
    </>
  );
}
