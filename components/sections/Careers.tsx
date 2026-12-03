"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Mail, ArrowUpRight } from "lucide-react";

interface CareersProps {
  onExploreClick: () => void;
}

export default function Careers({ onExploreClick }: CareersProps) {
  return (
    <section
      id="careers"
      className="py-12 sm:py-16 lg:py-20 relative border-t border-slate-200 surface-paper"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="glass-card group rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 text-center space-y-4"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Careers • MDTT Tech Solution</span>
          </div>

          <h2 className="section-title text-slate-900">
            Join Our <span className="text-blue-600">Team</span>
          </h2>

          <p className="text-[13px] lg:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Explore ways to develop practical skills in JavaScript, React,
            Next.js, Node.js, and MongoDB through guided learning and project
            work. Connect with us to discuss current roles and training paths.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onExploreClick}
              className="btn-brand-blue w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <span>Explore Roles</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 transition-colors"
            >
              <Mail className="w-4 h-4 text-blue-600" />
              <span>Contact Team</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}