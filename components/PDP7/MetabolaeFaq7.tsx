"use client";

import React, { useState } from "react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: "matiere",
    question: "Quelle est la matière et la composition de cet ensemble pyjama ?",
    answer:
      "Notre ensemble pyjama est confectionné en pur coton peigné doux et respirant de qualité supérieure. Il est léger, fluide et d'une grande douceur au toucher, offrant une excellente respirabilité pour garder votre corps à une température idéale toute la nuit sans irriter la peau.",
  },
  {
    id: "taille",
    question: "Comment choisir ma taille pour cet ensemble pyjama ?",
    answer:
      "Le pyjama taille fidèlement grâce à sa coupe fluide et sa taille élastiquée confortable. Nous vous conseillons de sélectionner votre taille habituelle. Si vous préférez une coupe plus ample et décontractée pour dormir ou vous détendre, vous pouvez opter pour la taille au-dessus.",
  },
  {
    id: "entretien",
    question: "Comment entretenir et laver mon pyjama pour préserver sa douceur ?",
    answer:
      "Lavez simplement votre ensemble en machine à 30°C sur cycle délicat avec des couleurs similaires. Le tissu a subi un traitement pré-rétrécissement afin de préserver sa coupe, sa douceur et l'éclat de ses motifs floraux lavage après lavage.",
  },
  {
    id: "livraison",
    question: "Quels sont les délais de livraison et les modes de paiement ?",
    answer:
      "Votre commande est expédiée sous 24h et livrée chez vous en 24 à 48h partout au Maroc. Vous bénéficiez du paiement sécurisé à la livraison en espèces (Cash on Delivery) après avoir reçu et vérifié votre colis.",
  },
];

export const MetabolaeFaq7: React.FC = () => {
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
