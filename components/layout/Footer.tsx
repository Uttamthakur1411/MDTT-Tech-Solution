"use client";

import React from "react";
import Logo from "@/components/ui/Logo";
import { NAV_LINKS, SERVICES_DATA } from "@/data/siteData";

interface FooterProps {
  onOpenLegal: (type: "privacy" | "terms") => void;
}

export default function Footer({ onOpenLegal }: FooterProps) {
  const navLinks = NAV_LINKS ?? [];
  const services = (SERVICES_DATA ?? []).filter(
    (item) => !item.title.toLowerCase().includes("mvp")
  );

  return (
    <footer className="bg-[#102247] text-white border-t border-[#25375e] pt-8 sm:pt-10 lg:pt-14 pb-6 lg:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-x-5 gap-y-7 sm:gap-8 lg:gap-10 pb-8 sm:pb-10 border-b border-slate-800/90">
          <div className="col-span-2 sm:col-span-3 lg:col-span-4 space-y-3.5">
            <Logo tone="inverse" />
            <p className="text-xs lg:text-sm text-slate-300 max-w-sm leading-relaxed">
              Main hub for{" "}
              <span className="text-white font-semibold">mdtt.net</span>{" "}
              buy-and-sell classifieds and{" "}
              <span className="text-white font-semibold">
                Training & IT Solutions
              </span>
              , covering practical IT work and hands-on JavaScript, React,
              Next.js, Node.js, Express, and MongoDB training.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-600/15 px-3 py-1 text-[11px] font-medium text-blue-300">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              <span>India • MDTT Tech Solution</span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Navigation
            </h4>
            <ul className="space-y-0.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs lg:text-sm text-slate-300 hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Services
            </h4>
            <ul className="space-y-0.5">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-xs lg:text-sm text-slate-300 hover:text-blue-400 transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
              Products & Training
            </h4>
            <ul className="space-y-0.5 text-xs lg:text-sm text-slate-300">
              <li>
                <a
                  href="https://mdtt.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition-colors"
                >
                  mdtt.net (Buy & Sell)
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="hover:text-blue-400 transition-colors"
                >
                  Training & IT Solutions
                </a>
              </li>
              <li>
                <a
                  href="#internship"
                  className="hover:text-blue-400 transition-colors"
                >
                  JS, Frontend, Backend & MERN
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-blue-400 transition-colors"
                >
                  Contact & Enquiries
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <p className="text-slate-300">
              © 2026 MDTT Tech Solution. All Rights Reserved.
            </p>
            <p className="text-[10px] text-slate-400">
              Built by{" "}
              <span className="font-semibold text-slate-200">
                Uttam Thakur
              </span>
            </p>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal("privacy")}
              className="text-slate-300 hover:text-blue-400 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal("terms")}
              className="text-slate-300 hover:text-blue-400 transition-colors cursor-pointer"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}