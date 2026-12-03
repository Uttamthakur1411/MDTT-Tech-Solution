"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Globe,
  Code2,
  Layers,
  Palette,
  Server,
  ShoppingBag,
  ArrowUpRight,
  LucideIcon,
} from "lucide-react";
import { SERVICES_DATA } from "@/data/siteData";

const ICON_MAP: Record<string, LucideIcon> = {
  Globe,
  Code2,
  Layers,
  Palette,
  Server,
  ShoppingBag,
};

export default function Services() {
  const services = (SERVICES_DATA ?? []).filter(
    (item) => !item.title.toLowerCase().includes("mvp")
  );

  return (
    <section
      id="services"
      className="py-12 sm:py-16 lg:py-20 relative border-t border-slate-200 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto space-y-3 mb-8"
        >
          <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
            Services & Solutions
          </span>

          <h2 className="section-title text-slate-900">
            IT & <span className="text-blue-600">Web Solutions</span>
          </h2>

          <p className="text-[13px] lg:text-sm text-slate-600 leading-relaxed">
            We pair modern web engineering with practical IT support, using
            clear scope and maintainable code to deliver reliable digital
            experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
          {services.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || Code2;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="glass-card group rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="h-10 w-10 rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/20 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 lg:w-5 lg:h-5" />
                    </div>

                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                        0{index + 1}
                      </span>
                      <h3 className="text-sm sm:text-base lg:text-lg font-bold text-slate-900">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <span className="h-7 w-7 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-400 group-hover:bg-blue-50 group-hover:border-blue-200 group-hover:text-blue-600 flex items-center justify-center transition-colors shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <p className="text-xs lg:text-sm text-slate-600 leading-relaxed pt-3 border-t border-slate-100">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}