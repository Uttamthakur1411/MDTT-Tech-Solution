"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  ArrowUpRight,
  ShoppingBag,
  Cpu,
  Search,
  Tag,
  Code2,
  Layers,
} from "lucide-react";

interface ProductsProps {
  onSelectProduct: (
    productName: "mdtt.net" | "Training & IT Solutions"
  ) => void;
}

export default function Products({ onSelectProduct }: ProductsProps) {
  return (
    <section
      id="products"
      className="py-12 sm:py-16 lg:py-20 relative border-t border-slate-200 surface-muted bg-grid-pattern overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-8 space-y-3"
        >
          <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
            Main Products
          </span>

          <h2 className="section-title text-slate-900">
            Core <span className="text-blue-600">Products</span>
          </h2>

          <p className="text-[13px] lg:text-sm text-slate-600 leading-relaxed">
            Our work brings together two complementary offerings:{" "}
            <span className="text-slate-900 font-semibold">mdtt.net</span> for
            everyday buying and selling, and{" "}
            <span className="text-slate-900 font-semibold">
              Training & IT Solutions
            </span>{" "}
            for practical support and hands-on technology learning.
          </p>
        </motion.div>

        {/* Two Core Product Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
          {/* PRODUCT 01: mdtt.net */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4 }}
            className="glass-card group rounded-2xl p-6 lg:p-7 flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm shadow-blue-600/25 shrink-0">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      mdtt.net
                    </h3>
                    <p className="text-[11px] font-semibold text-blue-600">
                      OLX-Style Buy & Sell Classifieds
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-600">
                  01 • Marketplace
                </span>
              </div>

              {/* Compact Marketplace Preview Strip */}
              <div className="rounded-xl bg-slate-50/90 border border-slate-200/90 p-3.5 mb-4">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="min-w-0 flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-500 flex-1">
                    <Search className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span className="truncate">
                      Buy & sell mobiles, bikes, electronics...
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold bg-blue-600 text-white px-2.5 py-1.5 rounded-lg shrink-0">
                    Post Ad
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {["Electronics", "Vehicles", "Home & More"].map((cat) => (
                    <div
                      key={cat}
                      className="rounded-lg bg-white border border-slate-200/90 py-1.5 px-2 text-center"
                    >
                      <Tag className="w-3 h-3 text-blue-600 mx-auto mb-0.5" />
                      <p className="text-[10px] font-medium text-slate-700 truncate">
                        {cat}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <p className="text-xs lg:text-sm text-slate-600 leading-relaxed mb-4">
                A simple, fast buy-and-sell classifieds marketplace where users
                can list products, filter categories, and connect directly with
                buyers and sellers.
              </p>

              {/* Features Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                {[
                  "Quick Buy & Sell Listings",
                  "Category-Wise Browsing",
                  "Direct Buyer-Seller Chat",
                  "Manage Active & Sold Ads",
                ].map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 text-xs text-slate-700"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Row */}
            <div className="flex items-center gap-2.5 pt-4 border-t border-slate-100">
              <a
                href="https://mdtt.net"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand-blue flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                <span>Visit mdtt.net</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <button
                type="button"
                onClick={() => onSelectProduct("mdtt.net")}
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
              >
                Details
              </button>
            </div>
          </motion.div>

          {/* PRODUCT 02: Training & IT Solutions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="glass-card group rounded-2xl p-6 lg:p-7 flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm shadow-blue-600/25 shrink-0">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      Training & IT Solutions
                    </h3>
                    <p className="text-[11px] font-semibold text-blue-600">
                      IT Services & Practical JS / MERN Training
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-600">
                  02 • Tech & Learning
                </span>
              </div>

              {/* Compact Stack & IT Preview Strip */}
              <div className="rounded-xl bg-slate-50/90 border border-slate-200/90 p-3.5 mb-4">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="min-w-0 flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-600 flex-1">
                    <Code2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span className="truncate">
                      React • Next.js • Node • Express • MongoDB
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold bg-blue-50 border border-blue-200 text-blue-600 px-2.5 py-1 rounded-lg shrink-0">
                    JS & IT
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {["Frontend", "Backend APIs", "MERN Stack"].map((track) => (
                    <div
                      key={track}
                      className="rounded-lg bg-white border border-slate-200/90 py-1.5 px-2 text-center"
                    >
                      <Layers className="w-3 h-3 text-blue-600 mx-auto mb-0.5" />
                      <p className="text-[10px] font-medium text-slate-700 truncate">
                        {track}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <p className="text-xs lg:text-sm text-slate-600 leading-relaxed mb-4">
                Practical IT solutions for technical and web needs paired with
                hands-on JavaScript training across frontend, backend, and MERN
                stack development.
              </p>

              {/* Features Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                {[
                  "Practical IT & Web Solutions",
                  "MERN, React & Next.js Tracks",
                  "Node.js, Express & MongoDB",
                  "Hands-On Project Guidance",
                ].map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 text-xs text-slate-700"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Row */}
            <div className="flex items-center gap-2.5 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onSelectProduct("Training & IT Solutions")}
                className="btn-brand-blue flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold cursor-pointer"
              >
                <span>Explore Training & IT</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a
                href="#internship"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors"
              >
                Tracks
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}