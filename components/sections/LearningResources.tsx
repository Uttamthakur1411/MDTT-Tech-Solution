import React from "react";
import { ArrowUpRight, BookOpenText } from "lucide-react";
import { LEARNING_RESOURCES } from "@/data/siteData";

export default function LearningResources() {
  return (
    <section
      id="insights"
      className="surface-muted border-t border-slate-200 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
              <BookOpenText className="h-3.5 w-3.5" />
              Insights & learning
            </span>
            <h2 className="section-title text-slate-900">
              Keep learning from{" "}
              <span className="text-blue-600">trusted sources.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-600">
            Curated starting points from the official documentation teams behind
            the tools in our learning tracks.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {LEARNING_RESOURCES.map((resource) => (
            <article
              key={resource.title}
              className="glass-card flex min-h-[210px] flex-col rounded-2xl p-5 sm:p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                {resource.source}
              </p>
              <h3 className="mt-3 text-lg font-bold text-slate-900">
                {resource.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                {resource.description}
              </p>
              <a
                href={resource.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-colors hover:text-emerald-600"
              >
                Open resource <ArrowUpRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
