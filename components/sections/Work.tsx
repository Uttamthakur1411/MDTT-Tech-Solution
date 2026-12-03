import React from "react";
import { ArrowUpRight, CheckCircle2, ShoppingBag } from "lucide-react";

const CASE_STUDY = [
  {
    label: "Challenge",
    description:
      "Make it straightforward for people to publish listings and browse items by category.",
  },
  {
    label: "Approach",
    description:
      "Build mdtt.net around product listings, category discovery, and direct buyer-seller connections.",
  },
  {
    label: "What it shows",
    description:
      "A public in-house product example of MDTT's digital product and web development work.",
  },
];

export default function Work() {
  return (
    <section
      id="work"
      className="surface-paper border-t border-slate-200 py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
            <ShoppingBag className="h-3.5 w-3.5" />
            Verified product showcase
          </span>
          <h2 className="section-title text-slate-900">
            Work built around{" "}
            <span className="text-blue-600">real user needs.</span>
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Our current public case study is MDTT&apos;s own classifieds product.
            We do not present unverified client projects, partner logos, or
            performance figures as proof.
          </p>
        </div>

        <div className="grid items-stretch gap-5 lg:grid-cols-12">
          <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-blue-400/20 bg-[#08172a] p-5 sm:p-8 lg:col-span-5">
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-14 h-52 w-52 rounded-full bg-blue-600/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-16 -left-8 h-52 w-52 rounded-full bg-emerald-500/20 blur-3xl"
            />
            <div className="relative w-full max-w-sm rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-2xl backdrop-blur-xl">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <p className="text-sm font-bold tracking-tight text-white">
                    mdtt.net
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-blue-200/70">
                    Buy · Sell · Discover
                  </p>
                </div>
                <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-200">
                  Marketplace
                </span>
              </div>
              <div className="mb-4 rounded-xl border border-white/10 bg-[#071426]/80 px-3 py-2.5 text-xs text-slate-400">
                Search listings and categories...
              </div>
              <div className="grid grid-cols-2 gap-2">
                {["Electronics", "Vehicles", "Home & Living", "More categories"].map(
                  (category) => (
                    <div
                      key={category}
                      className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-xs font-medium text-slate-200"
                    >
                      {category}
                    </div>
                  ),
                )}
              </div>
              <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-400">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                A product preview, not a customer-results claim
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 sm:p-7 lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-600">
                  In-house product · Marketplace
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                  mdtt.net
                </h3>
              </div>
              <a
                href="https://mdtt.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand-blue inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                Visit product <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="space-y-4">
              {CASE_STUDY.map((step, index) => (
                <div
                  key={step.label}
                  className="grid gap-1 border-t border-slate-200 pt-4 sm:grid-cols-[130px_1fr] sm:gap-4"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    0{index + 1} · {step.label}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
