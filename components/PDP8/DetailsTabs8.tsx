"use client";

import React, { useState } from "react";

interface DetailsTabs8Props {
  rightSlot?: React.ReactNode;
}

export const DetailsTabs8: React.FC<DetailsTabs8Props> = ({ rightSlot }) => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const tabs = ["Détails de la Robe", "Tissu & Entretien", "Livraison"];

  const detailRows = [
    {
      title: "LE MODÈLE :",
      desc: "Robe caftan imprimée au style bohème chic avec encolure en V crantée et manches 3/4 fluides pour une élégance estivale sans effort.",
      icon: "/curvd_assets/pdp8_feat_2_norm.jpg",
    },
    {
      title: "LE STYLE :",
      desc: "Motifs ornementaux et floraux méditerranéens éclatants, sublimés par des liserés décoratifs raffinés le long du col, des manches et de l'ourlet.",
      icon: "/curvd_assets/012.svg",
    },
    {
      title: "LE TOUCHER :",
      desc: "Une matière légère et aérienne ultra-douce sur la peau, offrant un tombé vaporeux et une fraîcheur incomparable sous le soleil.",
      icon: "/curvd_assets/013.svg",
    },
    {
      title: "LA COUPE :",
      desc: "Silhouette tunique droite décontractée qui flatte toutes les morphologies sans mouler ni serrer, pour une liberté de mouvement absolue.",
      icon: "/curvd_assets/014.svg",
    },
    {
      title: "LA RESPIRABILITÉ :",
      desc: "Tissage fluide haute respirabilité qui favorise la circulation de l'air et régule naturellement la température lors des journées chaudes.",
      icon: "/curvd_assets/015.svg",
    },
    {
      title: "LA POLYVALENCE :",
      desc: "Se porte aussi bien en tenue de plage chic sur un maillot de bain qu'accessoirisée pour un déjeuner en terrasse ou une soirée décontractée.",
      icon: "/curvd_assets/016.svg",
    },
    {
      title: "LA DURABILITÉ :",
      desc: "Teintures résistantes et coutures soignées conçues pour préserver l'éclat des couleurs vives et la douceur lavage après lavage.",
      icon: "/curvd_assets/017.svg",
    },
  ];

  const shippingPoints = [
    "Livraison Rapide et Suivie dans tout le Maroc (24–48h)",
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
                width={idx === 0 ? 52 : 42}
                height={idx === 0 ? 52 : 44}
                className={
                  idx === 0
                    ? "w-[48px] h-[48px] sm:w-[54px] sm:h-[54px] flex-shrink-0 mt-0.5 object-contain rounded-md"
                    : "w-[42px] h-auto flex-shrink-0 mt-0.5 object-contain"
                }
                loading="lazy"
              />
              <div className="flex-1">
                <span className="block text-[14px] sm:text-[15px] font-bold text-[#313131] uppercase tracking-wider mb-1">
                  {row.title}
                </span>
                <p className="text-[13px] sm:text-[14px] text-[#636262] leading-[1.6]">
                  {row.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= Tab 1: Fabric & Care ================= */}
      {activeTab === 1 && (
        <div className="border border-[rgb(186,166,148)] rounded-[12px] p-5 sm:py-7 sm:px-6 bg-white animate-in fade-in duration-200">
          <div className="mb-6">
            <p className="text-[15px] sm:text-[16px] font-semibold text-[#313131] uppercase tracking-wider mb-2">
              COMPOSITION DU TISSU :
            </p>
            <p className="text-[14px] sm:text-[15px] text-[#797673] leading-[1.6]">
              Tissu aérien respirant effet coton doux haut de gamme. Conçu pour allier légèreté, fraîcheur thermique et tombé fluide infroissable.
            </p>
          </div>
          <div>
            <p className="text-[15px] sm:text-[16px] font-semibold text-[#313131] uppercase tracking-wider mb-2">
              CONSEILS D&apos;ENTRETIEN :
            </p>
            <ul className="list-disc pl-5 text-[14px] sm:text-[15px] text-[#797673] space-y-1.5 leading-[1.6]">
              <li>Lavage en machine à froid (30°C maximum) sur cycle délicat</li>
              <li>Laver avec des couleurs similaires pour préserver les motifs vifs</li>
              <li>Ne pas utiliser d&apos;eau de Javel ni d&apos;agents blanchissants</li>
              <li>Séchage naturel sur cintre à l&apos;ombre recommandé</li>
              <li>Repassage doux sur l&apos;envers si nécessaire</li>
            </ul>
          </div>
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
            Expédition rapide sous 24h. Vous ne payez qu&apos;à la livraison après vérification de votre robe.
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
