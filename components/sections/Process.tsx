"use client";

import React from "react";
import { motion } from "framer-motion";
import { DEVELOPMENT_STEPS } from "@/data/siteData";

export default function Process() {
  const steps = DEVELOPMENT_STEPS ?? [];

  return (
    <section
      id="process"
      className="py-12 sm:py-16 lg:py-20 relative border-t border-slate-200 surface-paper bg-grid-pattern overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-8 space-y-3"
        >
          <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
            How We Work
          </span>

          <h2 className="section-title text-slate-900">
            Execution <span className="text-blue-600">Process</span>
          </h2>

          <p className="text-[13px] lg:text-sm text-slate-600 leading-relaxed">
            From the first requirements conversation to release, clear stages
            keep priorities visible and help each build move forward with
            purpose.
          </p>
        </motion.div>

        {/* Distinct Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {steps.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: idx * 0.07 }}
              className="glass-card group rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 min-w-9 px-2.5 items-center justify-center rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-extrabold shadow-sm shadow-blue-600/20">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                    Step 0{idx + 1}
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