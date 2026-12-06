"use client";

import React, { useState } from "react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: "fabric",
    question: "Quelle est la matière et la composition de la robe caftan imprimée ?",
    answer:
      "La robe caftan est confectionnée dans un tissu haut de gamme ultra-léger et respirant au toucher soyeux. Elle offre un tombé vaporeux impeccable qui ne froisse pas facilement et laisse circuler l'air pour vous garder au frais même par forte chaleur.",
  },
  {
    id: "sizing",
    question: "Comment choisir ma taille pour cette robe caftan ?",
    answer:
      "La robe possède une coupe tunique décontractée (Relaxed Fit) conçue pour flatter toutes les silhouettes sans serrer. Nous vous recommandons de choisir votre taille habituelle. Si vous hésitez entre deux tailles, la coupe fluide s'adapte confortablement à votre morphologie.",
  },
  {
    id: "care",
    question: "Comment entretenir et laver ma robe caftan pour préserver ses couleurs ?",
    answer:
      "Nous préconisons un lavage en machine à 30°C sur cycle délicat avec des couleurs similaires, ou un lavage à la main. Séchez-la sur cintre à l'ombre pour conserver l'éclat des motifs floraux et la douceur des fibres lavage après lavage.",
  },
  {
    id: "delivery",
    question: "Quels sont les délais de livraison et le mode de paiement ?",
    answer:
      "Nous livrons partout au Maroc sous 24 à 48 heures. Le paiement s'effectue en espèces à la livraison (Cash on Delivery) après vérification de votre colis. Vous bénéficiez également de notre garantie Satisfait ou Remboursé sous 30 jours.",
  },
];

export const MetabolaeFaq8: React.FC = () => {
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
          Questions Fréquemment Posées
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
