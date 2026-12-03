import React from "react";
import Image from "next/image";
import {
  BriefcaseBusiness,
  Building2,
  Gauge,
  GraduationCap,
  Layers3,
  MonitorSmartphone,
  PanelsTopLeft,
  RefreshCw,
  ShieldCheck,
  ShoppingCart,
  Store,
} from "lucide-react";

const INDUSTRIES = [
  { label: "Education & e-learning", icon: GraduationCap },
  { label: "E-commerce & marketplaces", icon: ShoppingCart },
  { label: "Startups & small businesses", icon: Building2 },
  { label: "Retail & business management", icon: Store },
  { label: "Professional services", icon: BriefcaseBusiness },
  { label: "Digital platforms", icon: PanelsTopLeft },
];

const STANDARDS = [
  {
    title: "Responsive by design",
    description: "Plan for clear, usable experiences across mobile, tablet, and desktop.",
    icon: MonitorSmartphone,
  },
  {
    title: "Performance considered",
    description: "Keep page weight and interaction speed in mind while building.",
    icon: Gauge,
  },
  {
    title: "Security-conscious",
    description: "Use responsible data handling and appropriate security practices.",
    icon: ShieldCheck,
  },
  {
    title: "Built to evolve",
    description: "Favor modular solutions that can adapt as requirements change.",
    icon: Layers3,
  },
  {
    title: "Maintainable code",
    description: "Keep implementation organized, understandable, and supportable.",
    icon: PanelsTopLeft,
  },
  {
    title: "Continuous improvement",
    description: "Test, review feedback, and refine the experience over time.",
    icon: RefreshCw,
  },
];

export default function IndustriesStandards() {
  return (
    <section
      id="industries"
      className="surface-paper border-t border-slate-200 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl space-y-3">
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
            Where technology can help
          </span>
          <h2 className="section-title text-slate-900">
            Designed for real{" "}
            <span className="text-blue-600">business contexts.</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            These are areas where digital products and IT solutions can be
            useful—not a claim that MDTT has served every industry listed.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <article className="glass-card overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/9]">
              <Image
                src="/images/company/industries-contexts.webp"
                alt="Illustrative collage of technology in healthcare, commerce, and logistics"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071426]/90 via-[#071426]/10 to-transparent"
              />
              <p className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-[#071426]/70 px-3 py-1 text-[10px] font-medium text-white backdrop-blur">
                Illustrative visual · Not a client portfolio
              </p>
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="text-lg font-bold text-slate-900">
                Industries & use cases
              </h3>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {INDUSTRIES.map((industry) => {
                  const Icon = industry.icon;
                  return (
                    <li
                      key={industry.label}
                      className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-medium text-slate-700"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-blue-500" aria-hidden="true" />
                      {industry.label}
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>

          <article className="glass-card rounded-2xl p-5 sm:p-6">
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-600">
                How we aim to build
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                Development standards
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Practical engineering principles—not a substitute for
                project-specific requirements or formal certifications.
              </p>
            </div>
            <ul className="space-y-3">
              {STANDARDS.map((standard) => {
                const Icon = standard.icon;
                return (
                  <li
                    key={standard.title}
                    className="flex gap-3 border-t border-slate-100 pt-3"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900">
                        {standard.title}
                      </h4>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {standard.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
