"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  Layers,
  Server,
  Sparkles,
} from "lucide-react";
import { INTERNSHIP_DOMAINS, PROGRAM_HIGHLIGHTS } from "@/data/siteData";

interface InternshipProps {
  onApplyClick: (selectedDomain?: string) => void;
}

type CategoryFilter = "all" | "frontend" | "backend" | "mern";

const JS_TRACK_ITEMS: {
  title: string;
  stack: string;
  category: Exclude<CategoryFilter, "all">;
}[] = [
  {
    title: "MERN Stack Internship",
    stack: "MongoDB • Express • React • Node.js",
    category: "mern",
  },
  {
    title: "Frontend Engineering",
    stack: "JavaScript • TypeScript • React • Next.js • Tailwind",
    category: "frontend",
  },
  {
    title: "Backend & API Development",
    stack: "Node.js • Express • REST APIs • MongoDB",
    category: "backend",
  },
  {
    title: "Full-Stack JS Apps",
    stack: "Next.js App Router • State Management • APIs",
    category: "mern",
  },
];

export default function Internship({ onApplyClick }: InternshipProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("all");

  const filteredTracks =
    selectedCategory === "all"
      ? JS_TRACK_ITEMS
      : JS_TRACK_ITEMS.filter((item) => item.category === selectedCategory);

  const extraDomains = (INTERNSHIP_DOMAINS ?? []).filter(
    (domain) =>
      !JS_TRACK_ITEMS.some(
        (t) => t.title.toLowerCase() === domain.toLowerCase()
      )
  );

  return (
    <section
      id="internship"
      className="py-12 sm:py-16 lg:py-20 relative border-t border-blue-100 surface-training"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-white/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
            <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
            <span>Training & IT Solutions</span>
          </span>

          <h2 className="section-title text-slate-900">
            JS & <span className="text-blue-600">MERN Tracks</span>
          </h2>

          <p className="text-[13px] lg:text-sm text-slate-600 leading-relaxed">
            Build practical skills across JavaScript, Frontend, Backend, and
            full MERN workflows—covering React, Next.js, Node.js, Express, and
            MongoDB with hands-on project guidance.
          </p>
        </motion.div>

        {/* Filter Pills + Quick Apply */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", label: "All JS Tracks" },
                { id: "frontend", label: "Frontend" },
                { id: "backend", label: "Backend" },
                { id: "mern", label: "MERN & Full-Stack" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === tab.id
                    ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onApplyClick()}
            className="btn-brand-blue inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
          >
            <span>Apply Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 2x2 Track Cards Grid */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
          {filteredTracks.map((track, idx) => (
            <div
              key={track.title}
              className="glass-card group rounded-2xl p-5 flex items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="h-10 w-10 rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/20 flex items-center justify-center shrink-0 mt-0.5">
                  {track.category === "backend" ? (
                    <Server className="w-4 h-4" />
                  ) : (
                    <Layers className="w-4 h-4" />
                  )}
                </div>

                <div className="space-y-1 min-w-0">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                    0{idx + 1} • {track.category}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                    {track.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {track.stack}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onApplyClick(track.title)}
                className="shrink-0 rounded-xl border border-slate-200 bg-white hover:bg-blue-600 hover:border-blue-600 hover:text-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
              >
                Select
              </button>
            </div>
          ))}
        </div>

        {/* Optional Additional Domains from siteData */}
        {extraDomains.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-600">More tracks:</span>
            {extraDomains.map((domain) => (
              <button
                key={domain}
                type="button"
                onClick={() => onApplyClick(domain)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-pointer"
              >
                {domain}
              </button>
            ))}
          </div>
        )}

        {/* Compact Highlights Bar */}
        {(PROGRAM_HIGHLIGHTS ?? []).length > 0 && (
          <div className="mt-6 rounded-2xl bg-white border border-slate-200 p-5 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>Program Highlights</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {(PROGRAM_HIGHLIGHTS ?? []).map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-start gap-2 text-xs sm:text-sm text-slate-600"
                >
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}