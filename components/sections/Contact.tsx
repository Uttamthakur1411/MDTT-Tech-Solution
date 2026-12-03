"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Building2,
  MapPin,
  Mail,
  Send,
} from "lucide-react";
import { submitEnquiry } from "@/lib/submitEnquiry";

export default function Contact() {
  const [submissionNotice, setSubmissionNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    companyName: "",
    projectType: "",
    budgetRange: "",
    projectDescription: "",
    expectedTimeline: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const website = new FormData(e.currentTarget).get("website");
    setSubmissionNotice("");
    setIsSubmitting(true);

    try {
      await submitEnquiry({
        type: "project",
        ...formData,
        website: typeof website === "string" ? website : "",
      });
      router.push("/submission-success/project");
    } catch (error) {
      setSubmissionNotice(
        error instanceof Error
          ? error.message
          : "Your project enquiry could not be sent. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 lg:py-20 relative border-t border-white/10 surface-contact bg-grid-pattern overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Company Details */}
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-block rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#a9c5ff]">
              Project Enquiries
            </span>

            <h2 className="section-title text-white">
              Tell us about your{" "}
              <span className="text-[#a9c5ff]">project.</span>
            </h2>

            <p className="text-[13px] lg:text-sm text-[#c5d0c7] leading-relaxed">
              Share your goals, preferred timeline, and project scope. For
              JavaScript, React, Next.js, or MERN learning tracks, see the
              Training & Internship FAQs above.
            </p>

            <div className="space-y-3 pt-2">
              <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex items-center gap-3.5 shadow-2xs">
                <div className="h-9 w-9 rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/20 flex items-center justify-center shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    Organization
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">
                    MDTT Tech Solution
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex items-center gap-3.5 shadow-2xs">
                <div className="h-9 w-9 rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/20 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    Project Support
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-slate-700">
                    Web, product & IT enquiries
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 p-3.5 flex items-center gap-3.5 shadow-2xs">
                <div className="h-9 w-9 rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-medium text-slate-500">
                    Region
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">
                    India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Project enquiry form */}
          <div className="lg:col-span-7">
            <div className="careerhub-form">
              <form onSubmit={handleSubmit} aria-busy={isSubmitting}>
                <div className="careerhub-form-heading">
                  <span>PROJECT BRIEF</span>
                  <ArrowUpRight aria-hidden="true" size={18} />
                </div>

                <p
                  className="mb-4 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-xs leading-relaxed text-amber-700"
                  role="note"
                >
                  Submitting sends this brief through Resend by email to Uttam
                  Thakur at uttamthakur1411@gmail.com. Please do not include
                  confidential or sensitive information.
                </p>

                <input
                  aria-hidden="true"
                  autoComplete="off"
                  className="hidden"
                  name="website"
                  tabIndex={-1}
                  type="text"
                />

                <div className="grid gap-x-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="project-name">Name</label>
                    <input
                      id="project-name"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      maxLength={120}
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="business-email">Business email</label>
                    <input
                      id="business-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      maxLength={254}
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="you@company.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="company-name">
                      Company name <span>(optional)</span>
                    </label>
                    <input
                      id="company-name"
                      name="companyName"
                      type="text"
                      autoComplete="organization"
                      maxLength={160}
                      value={formData.companyName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          companyName: e.target.value,
                        })
                      }
                      placeholder="Company or organization"
                    />
                  </div>
                  <div>
                    <label htmlFor="project-type">Project type</label>
                    <select
                      id="project-type"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          projectType: e.target.value,
                        })
                      }
                    >
                      <option value="" disabled>
                        Select a project type
                      </option>
                      <option value="Website or web application">
                        Website or web application
                      </option>
                      <option value="E-commerce or marketplace">
                        E-commerce or marketplace
                      </option>
                      <option value="Dashboard or internal tool">
                        Dashboard or internal tool
                      </option>
                      <option value="API or integration">
                        API or integration
                      </option>
                      <option value="IT support">IT support</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget-range">
                      Budget range <span>(optional)</span>
                    </label>
                    <select
                      id="budget-range"
                      name="budgetRange"
                      value={formData.budgetRange}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          budgetRange: e.target.value,
                        })
                      }
                    >
                      <option value="">Select a range</option>
                      <option value="Below INR 50,000">Below ₹50,000</option>
                      <option value="INR 50,000 to INR 2,00,000">
                        ₹50,000–₹2,00,000
                      </option>
                      <option value="INR 2,00,000 to INR 5,00,000">
                        ₹2,00,000–₹5,00,000
                      </option>
                      <option value="Above INR 5,00,000">
                        Above ₹5,00,000
                      </option>
                      <option value="To be discussed">To be discussed</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="expected-timeline">
                      Expected timeline <span>(optional)</span>
                    </label>
                    <select
                      id="expected-timeline"
                      name="expectedTimeline"
                      value={formData.expectedTimeline}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          expectedTimeline: e.target.value,
                        })
                      }
                    >
                      <option value="">Choose a timeline</option>
                      <option value="Within 1 month">Within 1 month</option>
                      <option value="1 to 3 months">1–3 months</option>
                      <option value="3 to 6 months">3–6 months</option>
                      <option value="Flexible">Flexible</option>
                      <option value="Not decided">Not decided</option>
                    </select>
                  </div>
                </div>

                <label htmlFor="project-description">
                  Project description
                </label>
                <textarea
                  id="project-description"
                  name="projectDescription"
                  rows={5}
                  required
                  maxLength={3000}
                  value={formData.projectDescription}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      projectDescription: e.target.value,
                    })
                  }
                  placeholder="What are you looking to build or improve?"
                />

                <p className="mt-4 text-[10px] text-slate-500">
                  Company, budget, and timeline details are optional.
                </p>

                <button
                  type="submit"
                  className="careerhub-submit"
                  disabled={isSubmitting}
                >
                  <span>
                    {isSubmitting ? "Sending project brief..." : "Submit Project Brief"}
                  </span>
                  <Send aria-hidden="true" size={15} />
                </button>
                {submissionNotice && (
                  <p
                    className="mt-3 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-xs leading-relaxed text-amber-700"
                    role="alert"
                  >
                    {submissionNotice}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}