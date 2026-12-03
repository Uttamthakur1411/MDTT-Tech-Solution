import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Submission received",
  robots: { index: false, follow: false },
};

type SubmissionSuccessPageProps = {
  params: Promise<{ type: string }>;
};

export function generateStaticParams() {
  return [{ type: "project" }, { type: "internship" }];
}

export default async function SubmissionSuccessPage({
  params,
}: SubmissionSuccessPageProps) {
  const { type } = await params;
  if (type !== "project" && type !== "internship") notFound();

  const isInternship = type === "internship";

  return (
    <div className="surface-paper flex min-h-screen flex-col text-slate-900">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
        <section
          aria-labelledby="submission-success-title"
          className="glass-card w-full max-w-xl rounded-3xl p-7 text-center sm:p-10"
        >
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600/10 text-blue-600">
            <CheckCircle2 aria-hidden="true" className="h-9 w-9" />
          </div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
            MDTT Tech Solution
          </p>
          <h1
            id="submission-success-title"
            className="text-2xl font-extrabold text-slate-900 sm:text-3xl"
          >
            {isInternship
              ? "Application submitted"
              : "Project enquiry submitted"}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-600">
            {isInternship
              ? "Thank you for applying. Your details have been sent to Uttam Thakur at uttamsingh700178@gmail.com. The MDTT team can follow up using the email address you provided."
              : "Thank you for sharing your project brief. Your details have been sent to Uttam Thakur at uttamsingh700178@gmail.com. The MDTT team can follow up using the email address you provided."}
          </p>
          <Link
            href="/#home"
            className="btn-brand-blue mt-8 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
          >
            Back to MDTT
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </section>
      </main>
    </div>
  );
}
