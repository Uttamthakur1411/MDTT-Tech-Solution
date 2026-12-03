"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, X } from "lucide-react";
import { INTERNSHIP_DOMAINS } from "@/data/siteData";
import { submitEnquiry } from "@/lib/submitEnquiry";

interface ModalsProps {
  internshipModal: { open: boolean; domain?: string };
  onCloseInternship: () => void;
  productModal: "mdtt.net" | "Training & IT Solutions" | null;
  onCloseProduct: () => void;
  legalModal: "privacy" | "terms" | null;
  onCloseLegal: () => void;
}

export default function Modals({
  internshipModal,
  onCloseInternship,
  productModal,
  onCloseProduct,
  legalModal,
  onCloseLegal,
}: ModalsProps) {
  const [applicationNotice, setApplicationNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleApplicationSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const website = formData.get("website");
    setApplicationNotice("");
    setIsSubmitting(true);

    try {
      await submitEnquiry({
        type: "internship",
        fullName: String(formData.get("fullName") || ""),
        email: String(formData.get("email") || ""),
        domain: String(formData.get("domain") || ""),
        portfolioUrl: String(formData.get("portfolioUrl") || ""),
        website: typeof website === "string" ? website : "",
      });
      router.push("/submission-success/internship");
    } catch (error) {
      setApplicationNotice(
        error instanceof Error
          ? error.message
          : "Your application could not be sent. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* 1. Internship Application Modal */}
      {internshipModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 backdrop-blur-sm p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="internship-modal-title"
            className="glass-card relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={() => {
                setApplicationNotice("");
                onCloseInternship();
              }}
              disabled={isSubmitting}
              aria-label="Close modal"
              className="absolute top-5 right-5 h-8 w-8 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-500 hover:text-blue-600 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <>
              <h3
                id="internship-modal-title"
                className="mb-1 text-2xl font-bold text-slate-900"
              >
                Apply for Internship
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Explore current tracks and ask about availability.
              </p>
              <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-xs leading-relaxed text-amber-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  Submitting sends your application through Resend by email to
                  Uttam Thakur at uttamthakur1411@gmail.com. Please do not
                  include sensitive information.
                </p>
              </div>

              <form
                onSubmit={handleApplicationSubmit}
                aria-busy={isSubmitting}
                className="space-y-4"
              >
                  <input
                    aria-hidden="true"
                    autoComplete="off"
                    className="hidden"
                    name="website"
                    tabIndex={-1}
                    type="text"
                  />
                  <label className="sr-only" htmlFor="internship-full-name">
                    Full name
                  </label>
                  <input
                    id="internship-full-name"
                    name="fullName"
                    type="text"
                    maxLength={120}
                    required
                    autoComplete="name"
                    disabled={isSubmitting}
                    placeholder="Full Name *"
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:border-blue-600 focus:outline-none transition-colors"
                  />
                  <label className="sr-only" htmlFor="internship-email">
                    Email address
                  </label>
                  <input
                    id="internship-email"
                    name="email"
                    type="email"
                    maxLength={254}
                    required
                    autoComplete="email"
                    disabled={isSubmitting}
                    placeholder="Email Address *"
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:border-blue-600 focus:outline-none transition-colors"
                  />
                  <label className="sr-only" htmlFor="internship-domain">
                    Internship track
                  </label>
                  <select
                    id="internship-domain"
                    name="domain"
                    disabled={isSubmitting}
                    defaultValue={
                      internshipModal.domain || INTERNSHIP_DOMAINS[0]
                    }
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none transition-colors"
                  >
                    {INTERNSHIP_DOMAINS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                  <label className="sr-only" htmlFor="internship-portfolio">
                    GitHub or portfolio URL
                  </label>
                  <input
                    id="internship-portfolio"
                    name="portfolioUrl"
                    type="url"
                    maxLength={500}
                    autoComplete="url"
                    disabled={isSubmitting}
                    placeholder="GitHub / Portfolio Link (Optional)"
                    className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:border-blue-600 focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-brand-blue w-full rounded-xl py-3 text-sm font-semibold cursor-pointer"
                  >
                    {isSubmitting ? "Sending application..." : "Submit Application"}
                  </button>
                  {applicationNotice && (
                    <p
                      className="text-xs leading-relaxed text-amber-700"
                      role="alert"
                    >
                      We could not confirm your application. Please try again
                      or email Uttam Thakur directly.
                    </p>
                  )}
              </form>
            </>
          </div>
        </div>
      )}

      {/* 2. Product Preview Modal */}
      {productModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 backdrop-blur-sm p-4">
          <div className="glass-card rounded-3xl max-w-lg w-full p-6 sm:p-8 relative space-y-4">
            <button
              type="button"
              onClick={onCloseProduct}
              aria-label="Close product modal"
              className="absolute top-5 right-5 h-8 w-8 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-500 hover:text-blue-600 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-blue-600">
              MDTT Tech Solutions Product Ecosystem
            </span>
            <h3 className="text-2xl font-bold text-slate-900">
              {productModal}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {productModal === "mdtt.net"
                ? "mdtt.net helps people publish classified listings, browse categories, and connect with buyers and sellers."
                : "Training & IT Solutions brings practical IT services together with hands-on JavaScript, React, Next.js, and MERN learning tracks."}
            </p>
            <div className="pt-2">
              <a
                href="#contact"
                onClick={onCloseProduct}
                className="btn-brand-blue inline-flex w-full justify-center rounded-xl py-3 text-sm font-semibold"
              >
                Inquire About {productModal}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 3. Privacy & Terms Modal */}
      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 backdrop-blur-sm p-4">
          <div className="glass-card rounded-3xl max-w-xl w-full p-6 sm:p-8 relative space-y-4">
            <button
              type="button"
              onClick={onCloseLegal}
              aria-label="Close legal modal"
              className="absolute top-5 right-5 h-8 w-8 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-500 hover:text-blue-600 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-xl font-bold text-slate-900">
              {legalModal === "privacy"
                ? "Privacy Policy"
                : "Terms & Conditions"}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {legalModal === "privacy"
                ? "Information submitted through the project and internship forms is processed by Resend and emailed to Uttam Thakur at uttamthakur1411@gmail.com so MDTT can respond to the enquiry or application. Please do not submit confidential or sensitive information."
                : "All content, product branding (MDTT and MDTT New), and software assets showcased on this website are the intellectual property of MDTT Tech Solutions."}
            </p>
          </div>
        </div>
      )}
    </>
  );
}