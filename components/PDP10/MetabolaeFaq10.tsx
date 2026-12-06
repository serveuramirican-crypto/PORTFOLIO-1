"use client";

import React, { useState } from "react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: "diff",
    question: "What makes Ceylon cinnamon different from what most supplements use?",
    answer:
      "Nearly all cinnamon supplements are made with Cassia and it matters more than most people realize. Cassia is high in coumarin, which builds up and can stress your liver with regular use. Ceylon from Sri Lanka has almost none, making it the right choice for daily, therapeutic-level supplementation. Our 12-to-1 concentration delivers 7,200mg equivalent of actual Ceylon per softgel, in a bioavailable form your body can put to use.",
  },
  {
    id: "compare",
    question: "How does Metabolae compare to standard cinnamon capsules at the pharmacy?",
    answer:
      "What you'll find at the pharmacy is almost always low-dose Cassia in a basic capsule — minimal potency, minimal absorption. Metabolae uses a 12:1 Ceylon extract delivered in MCT oil. The difference in strength and bioavailability is significant: each softgel delivers the equivalent of 7,200mg of raw Ceylon bark in a form your body can genuinely absorb.",
  },
  {
    id: "safety",
    question: "Is it safe to take alongside my current medications?",
    answer:
      "Most people tolerate Ceylon cinnamon well, but if you're currently managing blood sugar with medication or taking blood thinners, have a conversation with your doctor before you start. That's good practice with any new supplement and worth the phone call.",
  },
  {
    id: "timeline",
    question: "When can I expect to notice a difference?",
    answer:
      "Energy and balance improvements tend to show up first, usually within the first 2–4 weeks for people who take it consistently. Blood sugar support takes longer to become measurable; plan for at least 6–8 weeks before drawing conclusions. How quickly you notice a difference depends on your starting point, diet, and daily habits.",
  },
];

export const MetabolaeFaq10: React.FC = () => {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggle = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="w-full bg-white py-14 sm:py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-[34px] font-bold text-center text-neutral-900 tracking-tight mb-8 sm:mb-12">
          Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-3.5 sm:gap-4">
          {FAQS.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                className="bg-[#f8f9fa] hover:bg-[#f3f4f6] transition-colors rounded-2xl overflow-hidden border border-neutral-100/80"
              >
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left py-4 sm:py-5 px-5 sm:px-7 flex items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <span className="font-medium text-neutral-900 text-sm sm:text-base leading-snug">
                    {faq.question}
                  </span>
                  <span
                    className={`shrink-0 w-6 h-6 flex items-center justify-center text-neutral-700 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-7 pb-5 sm:pb-6 pt-1 text-neutral-600 text-sm sm:text-[15px] leading-relaxed border-t border-neutral-200/40">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
