"use client";

import React from "react";

interface Testimonial {
  id: string;
  initial: string;
  name: string;
  location: string;
  quote: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "karim",
    initial: "K",
    name: "Karima B.",
    location: "Cliente vérifiée — Casablanca",
    quote: "Robe caftan reçue en 24h, motifs éclatants et tissu tellement doux. Je recommande vivement !",
  },
  {
    id: "sara",
    initial: "S",
    name: "Sara M.",
    location: "Cliente vérifiée — Rabat",
    quote: "Rapport qualité-prix imbattable. Tombé très fluide, livraison rapide et emballage soigné.",
  },
  {
    id: "youssef",
    initial: "Y",
    name: "Yasmine L.",
    location: "Cliente vérifiée — Marrakech",
    quote: "Paiement à la livraison, ça met en confiance. La robe caftan est tout simplement magnifique !",
  },
  {
    id: "fatima",
    initial: "F",
    name: "Fatima Z.",
    location: "Cliente vérifiée — Fès",
    quote: "Coupe très flatteuse, tissu aérien qui ne colle pas. Service client au top !",
  },
];

const METRICS = [
  {
    percent: "90%",
    text: "de nos clientes recommandent cette robe caftan à leurs proches.",
    dasharray: "147.026 163.363",
    dashoffset: "40.841",
  },
  {
    percent: "95%",
    text: "des acheteuses sont conquises par la coupe fluide et l'élégance des motifs de notre robe caftan.",
    dasharray: "155.195 163.363",
    dashoffset: "40.841",
  },
  {
    percent: "89%",
    text: "des commandes sont livrées en moins de 48 heures partout au Maroc.",
    dasharray: "145.393 163.363",
    dashoffset: "40.841",
  },
  {
    percent: "91%",
    text: "des clientes apprécient l'option de paiement à la livraison après vérification du colis.",
    dasharray: "148.660 163.363",
    dashoffset: "40.841",
  },
];

export const RovenaReviewsSection8: React.FC = () => {
  // Duplicate for seamless 50% infinite scroll
  const scrollCards = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="w-full bg-white py-12 md:py-16 px-6 overflow-hidden">
      <style>{`
        @keyframes rovena-ts-scroll {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }
        .rovena-ts-track {
          display: flex;
          flex-direction: column;
          gap: 16px;
          animation: rovena-ts-scroll 20s linear infinite;
        }
        .rovena-ts-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        
        {/* Left Column: Vertically Auto-Scrolling Testimonials */}
        <div
          className="relative overflow-hidden w-full"
          style={{
            height: "480px",
            maskImage: "linear-gradient(transparent 0%, black 12%, black 88%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(transparent 0%, black 12%, black 88%, transparent 100%)",
          }}
        >
          <div className="rovena-ts-track">
            {scrollCards.map((card, index) => (
              <div
                key={`${card.id}-${index}`}
                className="bg-white border border-[#e8e8e8] rounded-[20px] p-5 shadow-[0_4px_24px_rgba(0,0,0,0.06)] transition-transform hover:scale-[1.01]"
              >
                <p className="text-[0.9rem] leading-[1.6] text-[#444444] mb-4">
                  {card.quote}
                </p>
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-[#e8c84a] flex items-center justify-center text-white font-bold text-base shrink-0 shadow-xs">
                    {card.initial}
                  </div>
                  <div>
                    <p className="text-[0.85rem] font-semibold text-[#1a1a1a] leading-tight m-0">
                      {card.name}
                    </p>
                    <p className="text-[0.78rem] text-[#444444]/65 leading-tight m-0 mt-0.5">
                      {card.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Key Statistics & Percentages */}
        <div className="w-full pl-0 md:pl-2">
          <h2 className="text-[clamp(1.3rem,2.5vw,1.9rem)] font-semibold text-[#1a1a1a] leading-tight mb-7 tracking-tight">
            Nos Résultats Parlent d&apos;Eux-Mêmes
          </h2>

          <div className="flex flex-col gap-5 sm:gap-6">
            {METRICS.map((metric, idx) => (
              <div key={idx} className="flex items-center gap-4 sm:gap-4.5">
                {/* Radial Circular Progress */}
                <div className="relative shrink-0 w-16 h-16">
                  <svg
                    viewBox="0 0 60 60"
                    width="64"
                    height="64"
                    className="-rotate-90"
                  >
                    <circle
                      cx="30"
                      cy="30"
                      r="26"
                      fill="none"
                      stroke="#f0f0f0"
                      strokeWidth="5"
                    />
                    <circle
                      cx="30"
                      cy="30"
                      r="26"
                      fill="none"
                      stroke="#e8c84a"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={metric.dasharray}
                      strokeDashoffset={metric.dashoffset}
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[0.82rem] font-bold text-[#1a1a1a]">
                    {metric.percent}
                  </span>
                </div>

                {/* Description */}
                <p className="text-[0.92rem] sm:text-[0.95rem] leading-relaxed text-[#444444] m-0">
                  {metric.text}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
