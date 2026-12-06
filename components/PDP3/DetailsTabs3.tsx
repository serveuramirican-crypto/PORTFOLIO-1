"use client";

import React, { useState } from "react";

interface DetailsTabs3Props {
  rightSlot?: React.ReactNode;
}

export const DetailsTabs3: React.FC<DetailsTabs3Props> = ({ rightSlot }) => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const tabs = ["The Details", "Fabric & Care", "Shipping"];

  const detailRows = [
    {
      title: "THE RUNDOWN:",
      desc: "An ultralight hooded puffer jacket engineered with advanced thermal insulation and an all-weather water-repellent shell.",
      icon: "/curvd_assets/pdp3/sb_feat_warmth.jpg",
    },
    {
      title: "THE LOOK:",
      desc: "A modern, tailored athletic silhouette that eliminates puffiness while delivering a sleek, structured drape.",
      icon: "/curvd_assets/012.svg",
    },
    {
      title: "THE FEEL:",
      desc: "Featherlight comfort with a high-density thermal core that traps body heat without feeling bulky or restrictive.",
      icon: "/curvd_assets/013.svg",
    },
    {
      title: "THE WEATHER-SHIELD:",
      desc: "Windproof micro-ripstop shell repels drizzle, light snow, and freezing gusts to keep you dry and comfortable.",
      icon: "/curvd_assets/014.svg",
    },
    {
      title: "THE MOBILITY:",
      desc: "Articulated shoulder and sleeve construction ensures complete freedom of movement during daily commutes or travel.",
      icon: "/curvd_assets/015.svg",
    },
    {
      title: "THE VERSATILITY:",
      desc: "One jacket for every plan. Office days, morning coffee runs, weekend road trips, and airport travel.",
      icon: "/curvd_assets/016.svg",
    },
    {
      title: "THE DIFFERENCE:",
      desc: "Heavy-duty thermal warmth blended with the featherweight ease, packability, and clean look of modern streetwear.",
      icon: "/curvd_assets/017.svg",
    },
  ];

  const shippingPoints = [
    "FAST & FREE Worldwide Tracked Delivery",
    "Cash on Delivery Available (Paiement à la livraison)",
    "30-Day Money-Back Guarantee",
    "Hassle-Free Size Exchanges",
    "Dedicated 24/7 Customer Support",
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
              className={`py-2 pb-2.5 px-2 text-center text-[16px] sm:text-[18px] transition-all cursor-pointer border-b-[3px] ${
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
                width={idx === 0 ? 64 : 42}
                height={idx === 0 ? 64 : 44}
                className={
                  idx === 0
                    ? "w-[60px] h-[60px] sm:w-[68px] sm:h-[68px] flex-shrink-0 mt-0.5 object-contain rounded-md"
                    : "w-[42px] h-[42px] sm:w-[46px] sm:h-[46px] flex-shrink-0 mt-0.5 object-contain rounded-md"
                }
                loading="lazy"
              />
              <div>
                <h4 className="font-bold text-[14px] sm:text-[15px] text-[#4C423B] tracking-[0.05em] uppercase mb-1">
                  {row.title}
                </h4>
                <p className="text-[14px] sm:text-[15px] text-[#252220] leading-relaxed">
                  {row.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= Tab 1: Fabric & Care ================= */}
      {activeTab === 1 && (
        <div className="border border-[rgb(186,166,148)] rounded-[12px] p-6 sm:p-8 bg-white animate-in fade-in duration-200 space-y-6">
          <div>
            <h4 className="font-bold text-[15px] sm:text-[16px] text-[#4C423B] uppercase tracking-wider mb-2">
              Materials &amp; Construction
            </h4>
            <ul className="list-disc pl-5 text-[14px] sm:text-[15px] text-[#252220] space-y-1.5 leading-relaxed">
              <li>
                <strong>Outer Shell:</strong> 100% High-Density Micro-Ripstop Nylon with DWR water-repellent coating.
              </li>
              <li>
                <strong>Insulation:</strong> Ultralight thermal cluster filling for maximum loft and warmth retention.
              </li>
              <li>
                <strong>Lining:</strong> 100% Breathable, anti-static smooth polyester for frictionless layering.
              </li>
              <li>
                <strong>Hardware:</strong> Heavy-duty, smooth-glide zippers with protective chin guard and storm flap.
              </li>
            </ul>
          </div>
          <div className="border-t border-[#EEE4DB] pt-5">
            <h4 className="font-bold text-[15px] sm:text-[16px] text-[#4C423B] uppercase tracking-wider mb-2">
              Care Instructions
            </h4>
            <p className="text-[14px] sm:text-[15px] text-[#252220] leading-relaxed">
              Machine wash cold on gentle cycle with mild detergent. Tumble dry low with clean dryer balls to restore full baffle loft. Do not bleach, iron, or dry clean.
            </p>
          </div>
        </div>
      )}

      {/* ================= Tab 2: Shipping & Returns ================= */}
      {activeTab === 2 && (
        <div className="border border-[rgb(186,166,148)] rounded-[12px] p-6 sm:p-8 bg-white animate-in fade-in duration-200">
          <h4 className="font-bold text-[15px] sm:text-[16px] text-[#4C423B] uppercase tracking-wider mb-4">
            Shipping &amp; Delivery
          </h4>
          <ul className="space-y-3.5 mb-6">
            {shippingPoints.map((point, idx) => (
              <li key={idx} className="flex items-center gap-3 text-[14px] sm:text-[15px] text-[#252220]">
                <span className="w-5 h-5 rounded-full bg-[#FAF7F5] border border-[#A89180] flex items-center justify-center shrink-0">
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="#A89180" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="text-[13px] text-[#736B63] border-t border-[#EEE4DB] pt-4 leading-relaxed">
            Orders are processed within 24 hours. Tracked delivery typically arrives within 1–3 business days.
          </p>
        </div>
      )}
    </div>
  );

  return (
    <section className="w-full bg-white py-12 sm:py-16 border-b border-neutral-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {rightSlot ? (
          <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-12 xl:gap-16">
            <div className="w-full lg:w-[55%] xl:w-[58%]">{tabsContent}</div>
            <div className="w-full lg:w-[45%] xl:w-[42%] lg:sticky lg:top-24 self-start">
              {rightSlot}
            </div>
          </div>
        ) : (
          <div className="max-w-[680px] mx-auto">{tabsContent}</div>
        )}
      </div>
    </section>
  );
};
