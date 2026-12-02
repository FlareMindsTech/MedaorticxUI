import React from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Download,
  FileText,
  Mail,
  ShieldCheck,
} from "lucide-react";

/**
 * MedAorticx Healthtek — Refund & Cancellation Policy
 *
 * Add this component to your React portfolio/site and register a route such as:
 * <Route path="/refund-policy" element={<RefundPolicyPage />} />
 *
 * Requires: lucide-react
 * Styling: Tailwind CSS
 */
const policySections = [
  {
    number: "01",
    title: "Registration Fee",
    body: (
      <>
        Any registration or administrative fee will be communicated before
        enrollment. Where a registration fee is stated as non-refundable, this
        will apply subject to applicable law and the circumstances of the case.
      </>
    ),
  },
  {
    number: "02",
    title: "Cancellation Before Course Commencement",
    body: (
      <>
        Students wishing to cancel before the course begins should submit a
        written cancellation request. Eligible refunds, if any, may take into
        account disclosed registration or administrative costs, materials
        already provided, services already delivered, and other reasonable
        disclosed costs.
      </>
    ),
  },
  {
    number: "03",
    title: "Cancellation After Course Commencement",
    body: (
      <>
        If a student withdraws after training has started, refund eligibility
        may be assessed based on the portion of the course already delivered,
        services used, materials or access provided, and applicable legal
        requirements.
      </>
    ),
  },
  {
    number: "04",
    title: "Institute Cancellation of a Course",
    body: (
      <>
        If MedAorticx Healthtek cancels a course before completion, affected
        students may be offered a suitable alternative batch, rescheduling, an
        alternative program, or an appropriate refund for services not
        provided, depending on the circumstances.
      </>
    ),
  },
  {
    number: "05",
    title: "Refund Requests",
    body: (
      <>
        Refund requests must be submitted in writing to{" "}
        <a
          className="font-semibold text-[#0D859C] underline decoration-[#0D859C]/30 underline-offset-4 transition hover:text-[#0B2545]"
          href="mailto:medaorticx@gmail.com"
        >
          medaorticx@gmail.com
        </a>{" "}
        and should include the student’s name, course name, admission number,
        payment receipt details, and reason for cancellation.
      </>
    ),
  },
  {
    number: "06",
    title: "Refund Processing",
    body: (
      <>
        Approved refunds will be processed within a reasonable period, subject
        to verification and applicable payment procedures.
      </>
    ),
  },
];

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F1F6FA] text-[#172B3A]">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#071930] via-[#0B2545] to-[#0D859C]">
        <div
          aria-hidden="true"
          className="absolute -right-28 -top-36 h-96 w-96 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -right-12 -top-20 h-64 w-64 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-24 h-80 w-80 rounded-full bg-[#139BB3]/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-8 sm:px-8 lg:px-10 lg:pb-24">
          <div className="flex items-center justify-between gap-4">
            <a
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur transition hover:bg-white/20"
            >
              <ArrowLeft size={16} />
              Back to home
            </a>
            <div className="flex items-center gap-3">
              <a
                href="/refund-policy.pdf"
                download="MedAorticx-Refund-Cancellation-Policy.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#0B2545] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#E6F6F9]"
              >
                <Download size={16} />
                <span className="hidden sm:inline">Download PDF</span>
                <span className="sm:hidden">PDF</span>
              </a>
              <span className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 lg:inline-flex">
                <ShieldCheck size={15} />
                MedAorticx Healthtek
              </span>
            </div>
          </div>

          <div className="mx-auto mt-16 max-w-3xl text-center sm:mt-20">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#8BE0E8] shadow-lg shadow-black/10 backdrop-blur">
              <FileText size={30} strokeWidth={1.7} />
            </div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#9BE7E9]">
              Student information
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Refund &amp; Cancellation
              <span className="mt-2 block text-[#9BE7E9]">Policy</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
              Clear guidance on course cancellations, refund requests, and
              processing at MedAorticx Healthtek.
            </p>
            <a
              href="/refund-policy.pdf"
              download="MedAorticx-Refund-Cancellation-Policy.pdf"
              className="mx-auto mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#0B2545] shadow-xl transition hover:-translate-y-0.5 hover:bg-[#E6F6F9]"
            >
              <Download size={18} />
              Download RefundPolicy
            </a>
          </div>
        </div>
      </section>

      {/* Policy content */}
      <section className="relative mx-auto -mt-8 max-w-5xl px-5 pb-20 sm:px-8 lg:px-10">
        <div className="overflow-hidden rounded-3xl border border-[#DCE8EF] bg-white shadow-[0_24px_70px_rgba(11,37,69,0.10)]">
          <div className="flex flex-col gap-4 border-b border-[#E7EEF3] bg-gradient-to-r from-[#F7FBFD] to-[#EAF6F8] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0D859C] shadow-sm">
                <CalendarDays size={21} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0B2545]">
                  Policy information
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Please read the following terms carefully
                </p>
              </div>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#CDE9EC] bg-white px-3.5 py-2 text-xs font-semibold text-[#0A7187]">
              <CheckCircle2 size={15} />
              Official policy
            </div>
          </div>

          <div className="px-6 py-8 sm:px-10 sm:py-10">
            <div className="space-y-3">
              {policySections.map((section) => (
                <article
                  key={section.number}
                  className="group grid gap-4 rounded-2xl border border-transparent p-4 transition duration-200 hover:border-[#D9EDF0] hover:bg-[#F7FBFC] sm:grid-cols-[56px_1fr] sm:gap-5 sm:p-5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E6F6F9] text-sm font-extrabold tracking-wide text-[#0D859C] transition group-hover:bg-[#0D859C] group-hover:text-white">
                    {section.number}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold leading-snug text-[#0B2545] sm:text-xl">
                      {section.title}
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-[15px] sm:leading-8">
                      {section.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Contact panel */}
            <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#0B2545] to-[#0D859C] p-6 text-white sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-xl">
                  <div className="mb-3 flex items-center gap-2 text-[#A5E9EC]">
                    <Mail size={18} />
                    <span className="text-xs font-bold uppercase tracking-[0.18em]">
                      Need assistance?
                    </span>
                  </div>
                  <h2 className="text-xl font-bold sm:text-2xl">
                    Submit your refund request
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-white/75">
                    Send your request and the required student and payment
                    details to our team by email.
                  </p>
                </div>
                <a
                  href="mailto:medaorticx@gmail.com?subject=Refund%20Request"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0B2545] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#E6F6F9]"
                >
                  Email our team
                  <ArrowUpRight size={17} />
                </a>
              </div>
              <div className="mt-6 flex items-center gap-2 border-t border-white/15 pt-5 text-sm text-white/80">
                <Clock3 size={16} className="text-[#A5E9EC]" />
                Approved refunds are processed within a reasonable period,
                subject to verification and applicable payment procedures.
              </div>
            </div>

            {/* Signatories */}
            <div className="mt-10 grid gap-5 border-t border-[#E7EEF3] pt-8 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E7EEF3] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D859C]">
                  Founder
                </p>
                <p className="mt-2 font-bold text-[#0B2545]">
                  Karan Prasath Boopathi
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Authorised Signatory
                </p>
              </div>
              <div className="rounded-xl border border-[#E7EEF3] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D859C]">
                  Co-Founder
                </p>
                <p className="mt-2 font-bold text-[#0B2545]">Cheran B</p>
                <p className="mt-1 text-sm text-slate-500">
                  Authorised Signatory
                </p>
              </div>
            </div>
          </div>
        </div>

        <footer className="px-4 pb-2 pt-8 text-center">
          <p className="text-sm font-semibold text-[#0B2545]">
            MedAorticx Healthtek
          </p>
          <p className="mt-1 text-xs leading-6 text-slate-500">
            Anupparpalayam, Tirupur – 641 652
            <span className="mx-2 text-[#0D859C]">•</span>
            +91 97913 00897
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs">
            <a
              className="font-medium text-[#0D859C] hover:text-[#0B2545]"
              href="mailto:medaorticx@gmail.com"
            >
              medaorticx@gmail.com
            </a>
            <a
              className="font-medium text-[#0D859C] hover:text-[#0B2545]"
              href="https://www.medaorticx.com"
              target="_blank"
              rel="noreferrer"
            >
              www.medaorticx.com
            </a>
          </div>
          <p className="mt-5 text-[11px] text-slate-400">
            © {new Date().getFullYear()} MedAorticx Healthtek. All rights
            reserved.
          </p>
        </footer>
      </section>
    </main>
  );
}
