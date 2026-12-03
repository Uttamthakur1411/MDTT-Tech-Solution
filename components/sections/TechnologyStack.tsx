import React from "react";
import { Code2, Database, GitBranch } from "lucide-react";
import { TECHNOLOGY_STACK } from "@/data/siteData";

const CATEGORY_ICONS = [Code2, Database, GitBranch];

export default function TechnologyStack() {
  return (
    <section
      id="technology"
      className="surface-paper border-t border-slate-200 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 max-w-2xl space-y-3">
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
            Technology toolkit
          </span>
          <h2 className="section-title text-slate-900">
            Modern tools for{" "}
            <span className="text-blue-600">digital work.</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Technologies we work with and explore across development services
            and practical learning tracks.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {TECHNOLOGY_STACK.map((group, index) => {
            const Icon = CATEGORY_ICONS[index];

            return (
              <article
                key={group.category}
                className="glass-card rounded-2xl p-5 sm:p-6"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-500">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    {group.category}
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.technologies.map((technology) => (
                    <li
                      key={technology}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
