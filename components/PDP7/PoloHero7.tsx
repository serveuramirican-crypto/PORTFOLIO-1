"use client";

import React from "react";
import { PoloGallery } from "../PoloHero/PoloGallery";
import { PoloBuyBox7 } from "./PoloBuyBox7";
import { CobraBundleOffer7 } from "./CobraBundleOffer7";
import { MetabolaeVideoReviews } from "../MetabolaeHero/MetabolaeVideoReviews";

export const PoloHero7: React.FC = () => {
  const images = [
    {
      src: "/curvd_assets/pdp2/hero_1.jpg",
      alt: "Ensemble Pyjama Floral Vue de Face",
    },
    {
      src: "/curvd_assets/pdp2/hero_2.jpg",
      alt: "Ensemble Pyjama Col et Boutons",
    },
    {
      src: "/curvd_assets/pdp2/hero_3.jpg",
      alt: "Ensemble Pyjama Vue de Profil",
    },
    {
      src: "/curvd_assets/pdp2/hero_4.jpg",
      alt: "Ensemble Pyjama Tissu et Finitions",
    },
    {
      src: "/curvd_assets/pdp2/hero_5.jpg",
      alt: "Ensemble Pyjama Coupe Fluide",
    },
    {
      src: "/curvd_assets/pdp2/hero_6.jpg",
      alt: "Ensemble Pyjama Vue Dos",
    },
  ];

  return (
    <section className="w-full bg-white border-b border-neutral-200">
      <div className="w-full max-w-[1440px] mx-auto px-0 sm:px-6 lg:px-8 py-0 sm:py-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-12 xl:gap-16">
          {/* ================= LEFT COLUMN: 2x2 Gallery & Mobile Carousel ================= */}
          <div className="w-full lg:w-[58%] xl:w-[60%] self-start">
            <PoloGallery images={images} />
          </div>

          {/* ================= RIGHT COLUMN: BuyBox, MetabolaeBundleOffer ================= */}
          <div className="w-full lg:w-[42%] xl:w-[40%] px-4 sm:px-0 py-6 sm:py-2 flex flex-col gap-4 lg:sticky lg:top-20 self-start">
            {/* 1. Main BuyBox */}
            <PoloBuyBox7 />

            {/* 2. COBRA Bundle Offer (Buy More Save More) */}
            <CobraBundleOffer7 />

            {/* 3. "What our customers are saying:" Video Reviews (3 Videos) */}
            <div className="w-full pt-1">
              <MetabolaeVideoReviews />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
