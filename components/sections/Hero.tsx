"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  GraduationCap,
  Sparkles,
  ShoppingBag,
  Cpu,
  CheckCircle2,
  ExternalLink,
  Layers,
  Code2,
} from "lucide-react";

type ProductKey = "mdtt" | "training";

const PRODUCT_DATA: Record<
  ProductKey,
  {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    highlights: string[];
    metrics: { label: string; value: string }[];
    ctaText: string;
    ctaHref: string;
  }
> = {
  mdtt: {
    badge: "01 • Buy & Sell Platform",
    title: "mdtt.net",
    subtitle: "Smart Classifieds & Second-Hand Marketplace",
    description:
      "Post items in minutes, explore deals across categories, and connect directly with buyers and sellers for fast, everyday trading.",
    highlights: [
      "Quick Ad Posting & Instant Category Filters",
      "Direct Buyer-to-Seller Deals Without Middlemen",
      "Clean Mobile & Desktop Browsing Experience",
    ],
    metrics: [
      { label: "Access", value: "Web & Mobile" },
      { label: "Experience", value: "Fast & Direct" },
    ],
    ctaText: "Visit mdtt.net",
    ctaHref: "https://mdtt.net",
  },
  training: {
    badge: "02 • Tech & Skill Wing",
    title: "Training & IT Solutions",
    subtitle: "Practical Software Training, Internships & IT Support",
    description:
      "Practical IT solutions for web and technical workflows paired with hands-on JavaScript, React, Next.js, and MERN training.",
    highlights: [
      "Practical IT Solutions & Technical Problem Solving",
      "Project-Based Training With Real Codebases",
      "Guided Internship Tracks for Career Growth",
    ],
    metrics: [
      { label: "Approach", value: "Project-First" },
      { label: "Support", value: "Mentor-Led" },
    ],
    ctaText: "See IT & Training",
    ctaHref: "#products",
  },
};

export default function Hero() {
  const [activeTab, setActiveTab] = useState<ProductKey>("mdtt");
  const current = PRODUCT_DATA[activeTab];

  return (
    <section
      id="home"
      className="relative flex items-center py-12 sm:py-16 lg:py-20 mt-16 lg:mt-20 overflow-hidden surface-paper bg-grid-pattern"
    >
      {/* Subtle Ambient Blue Glow */}
      <motion.div
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.04, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 right-0 h-[360px] w-[360px] rounded-full bg-blue-600/10 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-4 lg:space-y-5"
          >
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[11px] lg:text-xs font-semibold tracking-wide text-blue-600">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>MDTT TECH SOLUTION</span>
            </div>

            <h1 className="text-[clamp(45px,5.3vw,69px)] font-semibold tracking-[-0.075em] text-slate-900 leading-[1.07]">
              Technology that{" "}
              <span className="text-blue-600">works and grows.</span>
            </h1>

            <p className="text-[14px] text-slate-600 leading-relaxed max-w-xl">
              MDTT is a technology and digital solutions company with a
              hands-on learning ecosystem. Explore{" "}
              <span className="text-slate-900 font-semibold">mdtt.net</span>,
              discover practical IT services, or build modern web skills
              through guided learning.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#work"
                className="btn-brand-blue inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 lg:px-5 lg:py-3 text-xs sm:text-sm font-semibold"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#internship"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-200 px-4 py-2.5 lg:px-5 lg:py-3 text-xs sm:text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors"
              >
                <GraduationCap className="w-4 h-4 text-blue-600" />
                <span>Start Your Journey</span>
              </a>
            </div>

            {/* Bottom 2 Core Product Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-slate-200">
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 flex items-start gap-2.5">
                <Layers className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs lg:text-sm font-bold text-slate-900">
                    mdtt.net
                  </p>
                  <p className="text-[11px] lg:text-xs text-slate-500 leading-snug">
                    Buy, Sell & Classified Listings
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 flex items-start gap-2.5">
                <Code2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs lg:text-sm font-bold text-slate-900">
                    Training & IT Solutions
                  </p>
                  <p className="text-[11px] lg:text-xs text-slate-500 leading-snug">
                    IT Support, Skill Training & Internships
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Product Switcher Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="hero-visual-shell lg:col-span-6"
          >
            <span className="hero-float-chip hero-float-chip-top">
              React · Next.js · Node.js
            </span>
            <span className="hero-float-chip hero-float-chip-bottom">
              Digital products · Practical learning
            </span>
            <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-5 lg:p-6">
              {/* Tabs */}
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200 mb-4">
                <button
                  type="button"
                  onClick={() => setActiveTab("mdtt")}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs lg:text-sm font-semibold transition-all ${
                    activeTab === "mdtt"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>01. mdtt.net</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("training")}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs lg:text-sm font-semibold transition-all ${
                    activeTab === "training"
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>02. Training & IT</span>
                </button>
              </div>

              {/* Animated Product Panel */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-xl sm:rounded-2xl bg-slate-50 border border-blue-100 p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="inline-block rounded-full bg-blue-600 px-2.5 py-0.5 text-[10px] lg:text-xs font-bold text-white">
                      {current.badge}
                    </span>
                    <span className="text-[11px] lg:text-xs font-mono text-slate-400">
                      {activeTab === "mdtt" ? "01 / 02" : "02 / 02"}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900">
                    {current.title}
                  </h2>
                  <p className="text-xs lg:text-sm font-semibold text-blue-600 mt-0.5">
                    {current.subtitle}
                  </p>

                  <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {current.description}
                  </p>

                  <ul className="space-y-2 mt-4 pt-3.5 border-t border-slate-200">
                    {current.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs lg:text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 pt-3.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-4">
                      {current.metrics.map((m, idx) => (
                        <div key={idx}>
                          <p className="text-[10px] lg:text-xs uppercase tracking-wider text-slate-400">
                            {m.label}
                          </p>
                          <p className="text-xs lg:text-sm font-bold text-slate-900">
                            {m.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <a
                      href={current.ctaHref}
                      target={activeTab === "mdtt" ? "_blank" : undefined}
                      rel={
                        activeTab === "mdtt" ? "noopener noreferrer" : undefined
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 px-3.5 py-2 text-xs lg:text-sm font-semibold text-white transition-colors"
                    >
                      <span>{current.ctaText}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}