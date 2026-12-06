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
    id: "kenza",
    initial: "K",
    name: "Kenza B.",
    location: "Cliente vérifiée — Casablanca",
    quote: "Pyjama reçu en 24h, tissu magnifique et d'une douceur absolue sur la peau. Je recommande à 100% !",
  },
  {
    id: "sara",
    initial: "S",
    name: "Sara M.",
    location: "Cliente vérifiée — Rabat",
    quote: "Rapport qualité-prix exceptionnel. Le motif floral est sublime en vrai et la livraison a été ultra rapide.",
  },
  {
    id: "yasmine",
    initial: "Y",
    name: "Yasmine L.",
    location: "Cliente vérifiée — Marrakech",
    quote: "Paiement à la livraison après avoir vérifié mon colis. Le pyjama est doux, léger et très élégant.",
  },
  {
    id: "fatima",
    initial: "F",
    name: "Fatima Z.",
    location: "Cliente vérifiée — Fès",
    quote: "Service client très attentionné et produit d'une qualité remarquable. Je dors tellement mieux depuis !",
  },
];

const METRICS = [
  {
    percent: "90%",
    text: "de nos clientes recommandent notre ensemble pyjama à leurs proches.",
    dasharray: "147.026 163.363",
    dashoffset: "40.841",
  },
  {
    percent: "95%",
    text: "des acheteuses sont conquises par la douceur et la coupe élégante de notre pyjama.",
    dasharray: "155.195 163.363",
    dashoffset: "40.841",
  },
  {
    percent: "89%",
    text: "des commandes sont expédiées et livrées en moins de 48 heures au Maroc.",
    dasharray: "145.393 163.363",
    dashoffset: "40.841",
  },
  {
    percent: "91%",
    text: "des clientes apprécient la simplicité et la sécurité du paiement à la livraison.",
    dasharray: "148.660 163.363",
    dashoffset: "40.841",
  },
];

export const RovenaReviewsSection7: React.FC = () => {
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
                {/* 5 Stars */}
                <div className="flex gap-1 mb-2.5">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 fill-[#f59e0b] text-[#f59e0b]"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[0.95rem] font-medium leading-relaxed text-[#1a1a1a] mb-4">
                  &ldquo;{card.quote}&rdquo;
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#3b82f6] text-white flex items-center justify-center font-bold text-sm shrink-0">
                    {card.initial}
                  </div>
                  <div>
                    <div className="font-semibold text-[0.95rem] text-[#111111] flex items-center gap-1.5">
                      {card.name}
                      <svg
                        className="w-4 h-4 text-[#3b82f6] fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="text-xs text-[#888888]">{card.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Title + Circular Percentage Metrics */}
        <div className="flex flex-col justify-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#A89180] mb-2">
            AVIS VÉRIFIÉS • QUALITÉ SUPÉRIEURE
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111111] tracking-tight leading-tight mb-8">
            Nos Résultats Parlent d&apos;Eux-Mêmes
          </h2>

          <div className="flex flex-col gap-5 sm:gap-6">
            {METRICS.map((metric, idx) => (
              <div key={idx} className="flex items-center gap-4 sm:gap-5">
                {/* Circular Percentage Meter */}
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 flex items-center justify-center">
                  <svg
                    className="w-full h-full -rotate-90"
                    viewBox="0 0 60 60"
                  >
                    {/* Background Ring */}
                    <circle
                      cx="30"
                      cy="30"
                      r="26"
                      fill="none"
                      stroke="#f3f4f6"
                      strokeWidth="5"
                    />
                    {/* Value Ring */}
                    <circle
                      cx="30"
                      cy="30"
                      r="26"
                      fill="none"
                      stroke="#AF9985"
                      strokeWidth="5"
                      strokeDasharray={metric.dasharray}
                      strokeDashoffset={metric.dashoffset}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute font-bold text-xs sm:text-sm text-[#111111]">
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
