import React from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/siteData";

export default function FAQ() {
  return (
    <section
      id="faq"
      className="surface-paper border-t border-slate-200 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
        <div className="space-y-3 lg:col-span-2">
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
            Training & internship
          </span>
          <h2 className="section-title text-slate-900">
            Questions before{" "}
            <span className="text-blue-600">you begin?</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Program details can change by track. Confirm current fees,
            eligibility, and availability with MDTT before enrolling.
          </p>
        </div>
        <div className="space-y-3 lg:col-span-3">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.question}
              className="glass-card group rounded-xl px-4 py-4 sm:px-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-slate-900 marker:hidden">
                {item.question}
                <ChevronDown className="h-4 w-4 shrink-0 text-blue-500 transition-transform group-open:rotate-180" />
              </summary>
              <p className="pt-3 text-sm leading-relaxed text-slate-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
