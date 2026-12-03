import React from "react";
import { BookOpenCheck, BriefcaseBusiness, Rocket } from "lucide-react";

const LEARNING_STAGES = [
  {
    title: "Learn the foundations",
    description:
      "Build core understanding of JavaScript, web interfaces, APIs, and development workflows.",
    icon: BookOpenCheck,
  },
  {
    title: "Practice with projects",
    description:
      "Apply concepts in guided exercises and scoped projects instead of relying on theory alone.",
    icon: Rocket,
  },
  {
    title: "Prepare to share your work",
    description:
      "Develop clearer code habits, collaboration skills, and a portfolio you can explain.",
    icon: BriefcaseBusiness,
  },
];

export default function LearningEcosystem() {
  return (
    <section
      id="learning"
      className="surface-paper border-t border-slate-200 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl space-y-3">
          <span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Learning ecosystem
          </span>
          <h2 className="section-title text-slate-900">
            Learn it. Build it.{" "}
            <span className="text-blue-600">Explain it.</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            A practical pathway that connects fundamentals to project work and
            career preparation—without promising outcomes that depend on each
            learner&apos;s effort and program requirements.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {LEARNING_STAGES.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <article
                key={stage.title}
                className="glass-card rounded-2xl p-5 sm:p-6"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-400">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {stage.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
