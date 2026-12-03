import React from "react";
import Image from "next/image";
import { ArrowUpRight, GraduationCap, MessageCircle } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden border-t border-white/10 py-10 sm:py-14 lg:py-16">
      <Image
        src="/images/company/network-cta.webp"
        alt=""
        fill
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061326]/95 via-[#061326]/85 to-[#061326]/65"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-200">
            Start a conversation
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Let&apos;s build something meaningful.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            Have an idea, a business challenge, or a goal to learn modern
            technology? Explore digital possibilities and practical next steps
            with MDTT.
          </p>
          <p className="mt-4 text-sm font-semibold tracking-wide text-emerald-200">
            Build your ideas. Explore technology. Grow with MDTT.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#contact"
              className="btn-brand-blue inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              Start a Project <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#internship"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/15"
            >
              Explore Training <GraduationCap className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-200 transition-colors hover:text-white"
            >
              Contact Our Team <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
