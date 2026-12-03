"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import {
  ArrowUpRight,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import Logo from "@/components/ui/Logo";
import { NAV_LINKS } from "@/data/siteData";

type Theme = "dark" | "light";
const THEME_STORAGE_KEY = "mdtt-theme-v2";

function subscribeToTheme(onChange: () => void) {
  window.addEventListener("mdtt-theme-change", onChange);
  return () => window.removeEventListener("mdtt-theme-change", onChange);
}

function getThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerThemeSnapshot(): Theme {
  return "light";
}

const SEARCH_ITEMS = [
  ...NAV_LINKS.map((link) => ({
    ...link,
    keywords: link.label,
  })),
  {
    label: "Our Work and Case Study",
    href: "#work",
    keywords: "portfolio case study mdtt.net verified product",
  },
  {
    label: "Mission, vision, and core values",
    href: "#mission",
    keywords: "philosophy innovation transparency collaboration",
  },
  {
    label: "Industries and development standards",
    href: "#industries",
    keywords: "education ecommerce startup retail security performance",
  },
  {
    label: "mdtt.net marketplace",
    href: "#products",
    keywords: "classifieds buy sell marketplace product",
  },
  {
    label: "JavaScript and MERN learning tracks",
    href: "#internship",
    keywords: "training internship javascript react next node express mongodb",
  },
  {
    label: "Technology stack",
    href: "#technology",
    keywords: "typescript python java mysql git github",
  },
  {
    label: "Learning ecosystem",
    href: "#learning",
    keywords: "student projects learning outcomes internship",
  },
  {
    label: "Insights and learning resources",
    href: "#insights",
    keywords: "javascript react next.js documentation tutorials",
  },
  {
    label: "Frequently asked questions",
    href: "#faq",
    keywords: "fees duration eligibility certificate admission",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    const nextTheme = savedTheme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    window.dispatchEvent(new Event("mdtt-theme-change"));
  }, []);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }

      if (event.key === "Escape") {
        setSearchOpen(false);
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    window.dispatchEvent(new Event("mdtt-theme-change"));
  };

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const searchResults = SEARCH_ITEMS.filter((item) =>
    `${item.label} ${item.keywords}`.toLowerCase().includes(normalizedSearch),
  ).slice(0, 7);

  return (
    <header
      className={`site-navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl border-b border-slate-200 py-3 shadow-sm"
          : "backdrop-blur-md py-4 lg:py-5 border-b border-transparent"
      }`}
    >
      <div className="navbar-top-row max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Logo />

          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Main Navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-blue-600 hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setSearchOpen(true);
              }}
              aria-label="Search the website"
              title="Search (Ctrl+K)"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <div className="hidden lg:flex items-center">
              <a
                href="#contact"
                className="btn-brand-blue inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-600"
            >
              {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="navbar-mobile-menu lg:hidden surface-paper border-b border-slate-200 px-4 pt-3 pb-5 space-y-1.5 shadow-lg max-h-[75vh] overflow-y-auto">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2.5 px-1">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="btn-brand-blue flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold"
            >
              <span>Get In Touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}

      {searchOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-slate-950/65 px-4 pt-[12vh] backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSearchOpen(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="site-search-title"
            className="glass-card w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-4">
              <Search className="h-5 w-5 shrink-0 text-blue-600" />
              <h2 id="site-search-title" className="sr-only">
                Search MDTT Tech Solutions
              </h2>
              <input
                autoFocus
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search services, products, tracks..."
                aria-label="Search services, products, and learning tracks"
                className="h-14 min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {searchResults.length ? (
                searchResults.map((item) => (
                  <a
                    key={`${item.href}-${item.label}`}
                    href={item.href}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-sm text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-600"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </a>
                ))
              ) : (
                <p className="px-3 py-6 text-center text-sm text-slate-500">
                  No matching pages or topics. Try another search.
                </p>
              )}
            </div>
            <p className="border-t border-slate-200 px-4 py-2.5 text-[11px] text-slate-500">
              Press Esc to close · Ctrl+K to search
            </p>
          </section>
        </div>
      )}
    </header>
  );
}