"use client";

import { useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";

const faqs = [
  {
    question: "How long does a typical project take?",
    answer:
      "Timelines vary by scope, but most website projects wrap up in 4–8 weeks. Brand strategy engagements typically run 2–3 weeks, while ongoing retainers are structured in monthly cycles. We'll give you a firm timeline in your proposal.",
  },
  {
    question: "What does the onboarding process look like?",
    answer:
      "After signing, you'll receive a welcome email with a shared project workspace, questionnaire, and your discovery call booking link. Within 48 hours we're fully up to speed and sprint planning begins.",
  },
  {
    question: "Do you work with early-stage startups or only established businesses?",
    answer:
      "Both. We have packages suited for funded startups building their first serious digital presence, and growth retainers for established businesses looking to scale. If you're pre-revenue, let's talk—we'll be upfront about fit.",
  },
  {
    question: "How do revisions work?",
    answer:
      "Every project includes two dedicated revision rounds after the initial delivery. Revisions are scoped to the original brief. Additional rounds or scope changes are priced transparently—no surprise invoices.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We monitor performance for 30 days post-launch at no extra charge and provide a written optimization roadmap. Clients on a support retainer get ongoing updates, A/B testing, and a dedicated account manager.",
  },
  {
    question: "What's your pricing structure?",
    answer:
      "We offer project-based pricing for defined deliverables and monthly retainers for ongoing work. Project quotes start after your discovery call so we can scope accurately. We publish ballpark ranges on request.",
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-slate-100 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-6 group"
        aria-expanded={open}
      >
        <span className="text-base font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
          {question}
        </span>
        <span
          className={`flex-shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full border transition-all duration-200 ${
            open
              ? "bg-indigo-600 border-indigo-600 text-white rotate-45"
              : "bg-white border-slate-200 text-slate-500"
          }`}
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </span>
      </button>

      <div
        aria-hidden={!open}
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-96 pb-5" : "max-h-0"
        }`}
      >
        <p className="text-slate-500 leading-relaxed text-sm pr-12">{answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          {/* Left column */}
          <div className="lg:sticky lg:top-24">
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
              Common questions, honest answers
            </h2>
            <p className="mt-4 text-lg text-slate-500 leading-relaxed">
              Still have questions? Reach out and we&apos;ll reply within one business
              day.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-8 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              Contact our team
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>

          {/* Right column – accordion */}
          <div className="divide-y-0">
            {faqs.map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
