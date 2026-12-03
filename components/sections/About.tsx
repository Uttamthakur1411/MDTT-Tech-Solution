"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Cpu, ArrowUpRight } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="py-12 sm:py-16 lg:py-20 border-t border-slate-200 surface-training"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto space-y-3"
        >
          <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
            About MDTT
          </span>

          <h2 className="section-title text-slate-900">
            <span className="text-blue-600">mdtt.net</span> & IT Training
          </h2>

          <p className="text-[13px] lg:text-sm text-slate-600 leading-relaxed">
            MDTT brings two connected offerings together:{" "}
            <span className="text-slate-900 font-semibold">mdtt.net</span>{" "}
            helps people discover and list items, while{" "}
            <span className="text-slate-900 font-semibold">
              Training & IT Solutions
            </span>{" "}
            provides practical IT support and guided, hands-on learning.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {/* Card 01 */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4 }}
            className="glass-card group relative rounded-2xl p-6 lg:p-7 flex flex-col justify-between gap-6 overflow-hidden"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="h-11 w-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm shadow-blue-600/25">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <span className="rounded-full bg-blue-50 border border-blue-200/80 px-3 py-1 text-[11px] font-semibold text-blue-600">
                  01 • Marketplace
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900">
                  mdtt.net
                </h3>
                <p className="text-xs lg:text-sm text-slate-600 leading-relaxed">
                  Fast buy-and-sell listings across categories with direct
                  connections.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <a
                href="https://mdtt.net"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs lg:text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
              >
                <span>Open mdtt.net</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Card 02 */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="glass-card group relative rounded-2xl p-6 lg:p-7 flex flex-col justify-between gap-6 overflow-hidden"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="h-11 w-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm shadow-blue-600/25">
                  <Cpu className="w-5 h-5" />
                </div>
                <span className="rounded-full bg-blue-50 border border-blue-200/80 px-3 py-1 text-[11px] font-semibold text-blue-600">
                  02 • Tech & Learning
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900">
                  Training & IT Solutions
                </h3>
                <p className="text-xs lg:text-sm text-slate-600 leading-relaxed">
                  Practical IT support and hands-on training for job-ready skills.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <a
                href="#products"
                className="inline-flex items-center gap-1.5 text-xs lg:text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
              >
                <span>Explore IT & Training</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-7 flex justify-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-xs font-semibold text-blue-700 transition-colors hover:border-blue-400 hover:bg-blue-50"
          >
            Have a project in mind? Tell us about it
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}