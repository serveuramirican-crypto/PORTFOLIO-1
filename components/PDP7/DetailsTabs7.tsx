"use client";

import React, { useState } from "react";

interface DetailsTabs7Props {
  rightSlot?: React.ReactNode;
}

export const DetailsTabs7: React.FC<DetailsTabs7Props> = ({ rightSlot }) => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const tabs = ["Détails du Pyjama", "Tissu & Entretien", "Livraison"];

  const detailRows = [
    {
      title: "LE MODÈLE :",
      desc: "Ensemble pyjama 2 pièces raffiné avec chemise à col tailleur et pantalon droit assorti, conçu pour un sommeil paisible et un confort absolu.",
      icon: "/curvd_assets/pdp7_circ_1_norm.jpg",
    },
    {
      title: "LE STYLE :",
      desc: "Une silhouette élégante et féminine aux motifs floraux délicats, bordée d'un liseré soigné qui sublime vos moments de détente à la maison.",
      icon: "/curvd_assets/012.svg",
    },
    {
      title: "LE TOUCHER :",
      desc: "Une sensation de caresse ultra-douce sur la peau grâce à des fibres de coton respirant qui vous enveloppent sans jamais coller ni irriter.",
      icon: "/curvd_assets/013.svg",
    },
    {
      title: "L'AISANCE :",
      desc: "Coupe fluide et taille élastique souple qui accompagnent chacun de vos mouvements avec une légèreté totale tout au long de la nuit.",
      icon: "/curvd_assets/014.svg",
    },
    {
      title: "LA RESPIRABILITÉ :",
      desc: "Matière naturelle et aérée qui régule la température pour vous garder au frais en été et douillettement tempérée en mi-saison.",
      icon: "/curvd_assets/015.svg",
    },
    {
      title: "LA POLYVALENCE :",
      desc: "Idéal pour des nuits régénératrices, vos dimanches matin café à la main ou vos moments de détente cocooning.",
      icon: "/curvd_assets/016.svg",
    },
    {
      title: "LA DIFFÉRENCE :",
      desc: "Le raffinement d'un loungewear haut de gamme allié à la durabilité d'un ensemble qui conserve sa douceur lavage après lavage.",
      icon: "/curvd_assets/017.svg",
    },
  ];

  const shippingPoints = [
    "Livraison Rapide et Suivie dans tout le Maroc",
    "Paiement à la Livraison en Espèces (Cash on Delivery)",
    "Garantie Satisfait ou Remboursé sous 30 Jours",
    "Échanges Faciles de Taille en cas de Besoin",
    "Service Client Dédié disponible 7j/7",
  ];

  const tabsContent = (
    <div className="w-full">
      {/* Tab Navigation Bar */}
      <div className="grid grid-cols-3 mb-6" role="tablist">
        {tabs.map((tab, idx) => {
          const isActive = activeTab === idx;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              onClick={() => setActiveTab(idx)}
              className={`py-2 pb-2.5 px-2 text-center text-[15px] sm:text-[17px] transition-all cursor-pointer border-b-[3px] ${
                isActive
                  ? "border-[rgb(186,166,148)] text-[rgb(134,114,99)] font-semibold"
                  : "border-[rgb(217,217,217)] text-[rgb(15,15,15)] font-normal hover:text-black"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* ================= Tab 0: The Details ================= */}
      {activeTab === 0 && (
        <div className="border border-[rgb(186,166,148)] rounded-[12px] p-5 sm:py-7 sm:px-6 bg-white animate-in fade-in duration-200">
          {detailRows.map((row, idx) => (
            <div key={idx} className="flex gap-4 items-start mb-7 last:mb-0">
              <img
                src={row.icon}
                alt=""
                width={idx === 0 ? 50 : 42}
                height={idx === 0 ? 50 : 44}
                className={
                  idx === 0
                    ? "w-[48px] h-[48px] sm:w-[54px] sm:h-[54px] flex-shrink-0 mt-0.5 object-contain rounded-md"
                    : "w-[42px] h-auto flex-shrink-0 mt-0.5 object-contain"
                }
                loading="lazy"
              />
              <div>
                <p className="text-[16px] sm:text-[17px] font-bold text-[#907362] uppercase leading-[1.2] mb-1.5 sm:mb-2 tracking-tight">
                  {row.title}
                </p>
                <p className="text-[14px] sm:text-[15px] font-normal text-[#797673] leading-[1.45]">
                  {row.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= Tab 1: Fabric & Care ================= */}
      {activeTab === 1 && (
        <div className="bg-[#f7f7f7] border border-[#e8e8e8] rounded-[12px] p-5 sm:p-6 text-left animate-in fade-in duration-200">
          <p className="text-[17px] sm:text-[18px] font-bold text-[#313131] leading-[1.2] mb-4">
            Tissu Coton Doux Naturel &amp; Respirant
          </p>

          <div className="flex flex-col sm:flex-row gap-5 items-center mb-4.5">
            <div className="w-full sm:w-[46%] flex-shrink-0 rounded-[8px] overflow-hidden bg-neutral-200">
              <img
                src="/curvd_assets/018.png"
                alt="Tissu Coton Doux"
                width={198}
                height={111}
                className="w-full h-auto block object-cover"
              />
            </div>

            <ul className="w-full flex flex-col gap-3">
              <li className="flex items-center gap-2.5">
                <img
                  src="/curvd_assets/019.svg"
                  alt=""
                  width={49}
                  height={18}
                  className="w-[49px] h-[18px] flex-shrink-0"
                />
                <span className="text-[#baa694] text-xs sm:text-[13px] font-bold uppercase tracking-wider">
                  DOUCEUR SOIE
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <img
                  src="/curvd_assets/019.svg"
                  alt=""
                  width={49}
                  height={18}
                  className="w-[49px] h-[18px] flex-shrink-0"
                />
                <span className="text-[#baa694] text-xs sm:text-[13px] font-bold uppercase tracking-wider">
                  RESPIRABILITÉ
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <img
                  src="/curvd_assets/020.svg"
                  alt=""
                  width={49}
                  height={18}
                  className="w-[49px] h-[18px] flex-shrink-0"
                />
                <span className="text-[#baa694] text-xs sm:text-[13px] font-bold uppercase tracking-wider">
                  THERMORÉGULATION
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <img
                  src="/curvd_assets/020.svg"
                  alt=""
                  width={49}
                  height={18}
                  className="w-[49px] h-[18px] flex-shrink-0"
                />
                <span className="text-[#baa694] text-xs sm:text-[13px] font-bold uppercase tracking-wider">
                  RÉSISTANCE AU LAVAGE
                </span>
              </li>
            </ul>
          </div>

          <p className="text-[14px] sm:text-[15px] text-[#797673] leading-[1.5] mb-5">
            Notre tissu exclusif en pur coton peigné assure une caresse veloutée sur la peau et une excellente tenue. Idéal pour des nuits douces et un confort incomparable à la maison.
          </p>

          <p className="text-[16px] sm:text-[17px] font-bold text-[#313131] leading-[1.2] mb-3">
            Conseils d&apos;Entretien :
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-[14px] sm:text-[15px] text-[#797673] font-medium leading-[1.4] pl-2">
            <li>Lavage en machine à 30°C sur cycle délicat</li>
            <li>Séchage à l&apos;air libre ou au sèche-linge à basse température</li>
            <li>Ne pas utiliser d&apos;eau de javel</li>
            <li>Repassage doux sur l&apos;envers si souhaité</li>
            <li>Conserve ses couleurs et sa forme lavage après lavage</li>
          </ul>
        </div>
      )}

      {/* ================= Tab 2: Shipping ================= */}
      {activeTab === 2 && (
        <div className="border border-[rgb(186,166,148)] rounded-[12px] p-5 sm:py-7 sm:px-6 bg-white animate-in fade-in duration-200">
          <p className="text-[15px] sm:text-[16px] font-semibold text-[#313131] uppercase tracking-wider mb-4">
            VOTRE COMMANDE COMPREND :
          </p>
          <ul className="space-y-3 mb-4.5">
            {shippingPoints.map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-[14px] sm:text-[15px] font-semibold text-[#797673]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                  className="flex-shrink-0"
                >
                  <path
                    d="M8.88 17.08A8.2 8.2 0 1 0 8.88.69a8.2 8.2 0 0 0 0 16.39Z"
                    fill="#FBFAF6"
                    stroke="#216D34"
                    strokeWidth="1.37"
                  />
                  <path
                    d="M5.2 8.88L7.65 11.34L12.57 6.42"
                    stroke="#216D34"
                    strokeWidth="1.37"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="text-[14px] sm:text-[15px] text-[#797673] leading-[1.4] pt-1">
            Expédition soignée sous 24h. Vous ne payez qu&apos;à la réception après vérification de votre pyjama.
          </p>
        </div>
      )}
    </div>
  );

  return (
    <section className="w-full py-8 sm:py-14 bg-white">
      {rightSlot ? (
        <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start justify-center">
            <div className="w-full lg:col-span-6 xl:col-span-6 max-w-[620px] mx-auto lg:mx-0">
              {tabsContent}
            </div>
            <div className="w-full lg:col-span-6 xl:col-span-6 flex flex-col justify-start">
              {rightSlot}
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full max-w-[620px] sm:max-w-[660px] mx-auto px-4">
          {tabsContent}
        </div>
      )}
    </section>
  );
};
