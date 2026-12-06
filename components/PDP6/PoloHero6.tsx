"use client";

import React from "react";
import { PoloGallery } from "../PoloHero/PoloGallery";
import { PoloBuyBox6 } from "./PoloBuyBox6";
import { CobraBundleOffer6 } from "./CobraBundleOffer6";
import { MetabolaeVideoReviews } from "../MetabolaeHero/MetabolaeVideoReviews";

export const PoloHero6: React.FC = () => {
  const images = [
    {
      src: "/curvd_assets/pdp4/hero_1.webp",
      alt: "Polo Club Jacket Front View",
    },
    {
      src: "/curvd_assets/pdp4/hero_2.webp",
      alt: "Polo Club Jacket Hood & Collar Detail",
    },
    {
      src: "/curvd_assets/pdp4/hero_3.webp",
      alt: "Polo Club Jacket Side Profile",
    },
    {
      src: "/curvd_assets/pdp4/hero_4.webp",
      alt: "Polo Club Jacket Fabric & Zip",
    },
    {
      src: "/curvd_assets/pdp4/hero_5.webp",
      alt: "Polo Club Jacket Interior Lining",
    },
    {
      src: "/curvd_assets/pdp4/hero_6.webp",
      alt: "Polo Club Jacket Back View",
    },
    {
      src: "/curvd_assets/pdp4/hero_7.webp",
      alt: "Polo Club Jacket Full Fit View",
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
            <PoloBuyBox6 />

            {/* 2. COBRA Bundle Offer (Buy More Save More) */}
            <CobraBundleOffer6 />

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

