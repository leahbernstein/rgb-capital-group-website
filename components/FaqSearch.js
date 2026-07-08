"use client";

import { useMemo, useState } from "react";

// Placeholder FAQ content — replace with your real questions and answers whenever ready.
const FAQS = [
  {
    question: "What is a risk-managed approach to investing?",
    answer:
      "It means we actively adjust portfolio exposure based on market conditions, rather than holding a fixed allocation regardless of risk. The goal is to participate in growth while limiting downside during downturns.",
  },
  {
    question: "How do I schedule a consultation?",
    answer:
      "Click \"Book A Free Consultation\" on our homepage, or reach out directly through the Contact Us button in the navigation bar.",
  },
  {
    question: "What are your advisory fees?",
    answer:
      "Fees vary based on account size and services provided. We're happy to walk through our fee structure in detail during your initial consultation.",
  },
  {
    question: "Is my investment insured?",
    answer:
      "Brokerage accounts are typically covered by SIPC insurance, which protects against broker failure — not against market losses. We can explain exactly what's covered for your specific accounts.",
  },
  {
    question: "How often will I hear from my advisor?",
    answer:
      "You'll receive our weekly market insight newsletter, plus regular check-ins scheduled around your preferences — quarterly at minimum, more frequently if you'd like.",
  },
  {
    question: "What is the minimum investment to become a client?",
    answer:
      "Minimums vary by account type and strategy. Reach out via Contact Us and we can discuss what makes sense for your situation.",
  },
  {
    question: "How do you manage risk during market downturns?",
    answer:
      "We continuously monitor macro- and micro-market conditions and adjust exposure accordingly — reducing risk when conditions warrant, and re-engaging when opportunities emerge.",
  },
  {
    question: "Can I access my account online?",
    answer:
      "Yes — use the Client Login link at the top of any page to access your account portal.",
  },
  {
    question: "What is RGB Capital Group's investment philosophy?",
    answer:
      "Capital grows best when it's first protected. Preserving what you've earned is as important as growing it — every decision flows from that principle. Read more on our Philosophy page.",
  },
  {
    question: "How do I become a client?",
    answer:
      "Start with a free consultation so we can understand your goals and retirement timeline. From there, we'll walk you through account setup and next steps.",
  },
];

export default function FaqSearch() {
  const [query, setQuery] = useState("");
  const [openIndex, setOpenIndex] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQS;
    return FAQS.filter(
      (item) =>
        item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div>
      <div className="relative mx-auto max-w-xl">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search frequently asked questions…"
          className="w-full rounded-full border border-line bg-white px-6 py-3.5 text-sm text-[#2b2b2b]
            shadow-sm outline-none transition-shadow duration-200 placeholder:text-muted
            focus:border-accent focus:shadow-md"
        />
      </div>

      <p className="mt-4 text-center text-sm text-muted">
        {filtered.length} {filtered.length === 1 ? "result" : "results"}
      </p>

      <div className="mx-auto mt-8 max-w-3xl">
        {filtered.length === 0 && (
          <p className="py-10 text-center text-sm text-muted">
            No matching questions — try a different search term.
          </p>
        )}

        {filtered.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.question} className="border-b border-line">
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-5 text-left
                  text-base font-semibold text-[#2b2b2b] transition-colors duration-200 hover:text-accent"
              >
                {item.question}
                <span
                  className={`shrink-0 text-xl transition-transform duration-300 ${
                    isOpen ? "rotate-45 text-accent" : ""
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-out ${
                  isOpen ? "max-h-60 pb-5" : "max-h-0"
                }`}
              >
                <p className="text-sm text-muted md:text-base">{item.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}