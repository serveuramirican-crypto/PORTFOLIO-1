"use client";

import React, { useState } from "react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: "warmth",
    question: "How warm is the Polo Club Ultralight Puffer Jacket in cold weather?",
    answer:
      "The Polo Club jacket is engineered with high-density thermal cluster insulation that locks in body heat while remaining virtually weightless. It is designed for optimal comfort in temperatures ranging from 0°C to 18°C (32°F to 65°F), and serves as an ideal layering piece under heavy parkas in sub-zero alpine conditions.",
  },
  {
    id: "weather",
    question: "Is the jacket windproof and water-resistant?",
    answer:
      "Yes. The outer shell is crafted from high-density micro-ripstop nylon treated with a durable water-repellent (DWR) finish. It effectively shields against cold wind gusts, rain drizzle, and light snow, ensuring you stay dry and warm throughout your daily commute and outdoor activities.",
  },
  {
    id: "sizing",
    question: "How does the sizing fit and how do I pick the right size?",
    answer:
      "Our jackets feature a tailored Regular Fit designed true to standard European/US sizing. If you prefer to wear thick winter hoodies or heavy knit sweaters underneath, we recommend sizing up one size. You can also refer to our interactive Size Guide above for exact chest and length measurements.",
  },
  {
    id: "care",
    question: "Can I machine wash this jacket at home?",
    answer:
      "Yes, it is easy to care for! Machine wash on a gentle cold cycle with mild detergent. Tumble dry on low heat with 2–3 clean dryer balls (or tennis balls) to evenly fluff and redistribute the thermal insulation baffles. Do not bleach or dry clean.",
  },
  {
    id: "delivery",
    question: "What is your delivery, exchange, and payment policy?",
    answer:
      "We offer Fast Tracked Delivery (24–48 hours) with full Cash on Delivery (Paiement à la livraison) available. If the size or fit isn't 100% right, we offer a 30-Day Money-Back Guarantee and hassle-free size exchanges.",
  },
];

export const MetabolaeFaq3: React.FC = () => {
  const [openIds, setOpenIds] = useState<string[]>(["warmth"]);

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
