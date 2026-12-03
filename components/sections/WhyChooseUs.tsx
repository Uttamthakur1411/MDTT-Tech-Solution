"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { WHY_CHOOSE_US } from "@/data/siteData";

export default function WhyChooseUs() {
  const items = (WHY_CHOOSE_US ?? []).filter(
    (entry) => !entry.title.toLowerCase().includes("mvp")
  );

  return (
    <section
      id="why-choose-us"
      className="py-12 sm:py-16 lg:py-20 relative border-t border-slate-200 surface-muted"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-8 space-y-3"
        >
          <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
            Why Partner with MDTT
          </span>

          <h2 className="section-title text-slate-900">
            Technology that{" "}
            <span className="text-blue-600">moves you forward.</span>
          </h2>

          <p className="text-[13px] lg:text-sm text-slate-600 leading-relaxed">
            MDTT brings digital product development, practical IT solutions,
            and technology education together—guided by clear communication,
            practical thinking, and a focus on continuous improvement.
          </p>
        </motion.div>

        {/* Compact 3-Column Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {items.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="glass-card group rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-3.5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="h-9 w-9 rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/20 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  {item.title}
                </h3>
              </div>

              <p className="text-xs lg:text-sm text-slate-600 leading-relaxed pt-3 border-t border-slate-100">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}