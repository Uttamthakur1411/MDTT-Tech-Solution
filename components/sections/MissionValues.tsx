import React from "react";
import Image from "next/image";
import {
  Handshake,
  Lightbulb,
  MessageCircleMore,
  ShieldCheck,
  TrendingUp,
  Workflow,
} from "lucide-react";

const CORE_VALUES = [
  {
    title: "Innovation",
    description: "Use modern technology and thoughtful ideas to solve useful problems.",
    icon: Lightbulb,
  },
  {
    title: "Quality",
    description: "Value reliable experiences, maintainable code, and steady improvement.",
    icon: ShieldCheck,
  },
  {
    title: "Learning by doing",
    description: "Build understanding through practice, feedback, and project work.",
    icon: Workflow,
  },
  {
    title: "Transparency",
    description: "Set clear expectations and communicate honestly throughout the work.",
    icon: MessageCircleMore,
  },
  {
    title: "Collaboration",
    description: "Share knowledge and work together toward practical outcomes.",
    icon: Handshake,
  },
  {
    title: "Continuous growth",
    description: "Keep adapting as technology, people, and business needs evolve.",
    icon: TrendingUp,
  },
];

export default function MissionValues() {
  return (
    <section
      id="mission"
      className="surface-muted border-t border-slate-200 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl space-y-3">
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
            Mission, vision & values
          </span>
          <h2 className="section-title text-slate-900">
            Technology with{" "}
            <span className="text-blue-600">purpose.</span>
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <article className="glass-card rounded-2xl p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600">
                Our mission
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Deliver reliable digital solutions, develop useful technology
                products, and help people build practical skills for
                real-world opportunities.
              </p>
            </article>
            <article className="glass-card rounded-2xl p-5 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600">
                Our vision
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Grow into a trusted technology and learning brand that connects
                digital solutions, product thinking, and skill development.
              </p>
            </article>
            <div className="rounded-2xl border border-blue-400/20 bg-[#0a1a2e] p-5 sm:col-span-2 sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-300">
                Our philosophy
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                Build technology that solves real problems, share knowledge
                that creates opportunity, and keep improving through learning.
              </p>
            </div>
          </div>

          <div className="relative min-h-[240px] overflow-hidden rounded-2xl border border-blue-300/20 lg:col-span-5 lg:min-h-full">
            <Image
              src="/images/company/mission-network.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-[#061326]/50 via-[#061326]/45 to-[#061326]/90"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                Digital solutions · Products · Learning
              </span>
              <p className="mt-2 max-w-sm text-lg font-semibold leading-snug text-white sm:text-xl">
                Practical technology can create meaningful progress.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-9">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <h3 className="text-xl font-bold text-slate-900">What we believe in</h3>
            <p className="max-w-lg text-xs leading-relaxed text-slate-500">
              The principles that guide how we work, build, and learn.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <article
                  key={value.title}
                  className="glass-card flex gap-3 rounded-xl p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      {value.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {value.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
