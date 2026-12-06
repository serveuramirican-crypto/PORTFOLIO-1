"use client";

import React from "react";
import { PoloGallery } from "../PoloHero/PoloGallery";
import { PoloBuyBox3 } from "./PoloBuyBox3";
import { CobraBundleOffer } from "./CobraBundleOffer";
import { MetabolaeVideoReviews, VideoReview } from "../MetabolaeHero/MetabolaeVideoReviews";

const jacketVideoReviews: VideoReview[] = [
  {
    id: "man-v1",
    videoSrc: "/curvd_assets/pdp3/vsl_man_1.mp4",
    alt: "Alexandre T. Review",
    title: "Warmth Without Heavy Bulk",
    author: "Alexandre T.",
    role: "Verified Buyer",
    quote: "Incredible warmth without feeling heavy. The fit around the shoulders and waist is spot on!",
  },
  {
    id: "man-v2",
    videoSrc: "/curvd_assets/pdp3/vsl_man_1.mp4",
    alt: "Karim M. Review",
    title: "Windproof & Premium Zipper",
    author: "Karim M.",
    role: "Verified Buyer",
    quote: "Blocks cold morning winds completely and the zipper feels ultra sturdy. Best jacket I've bought.",
  },
  {
    id: "man-v3",
    videoSrc: "/curvd_assets/pdp3/vsl_man_1.mp4",
    alt: "David K. Review",
    title: "Ideal For Everyday Commute",
    author: "David K.",
    role: "Verified Buyer",
    quote: "Packs down small for flights and shakes out wrinkle-free. Keeps me comfortable all day.",
  },
];

export const PoloHero3: React.FC = () => {
  const images = [
    {
      src: "/curvd_assets/pdp3/hero_1.webp",
      alt: "Polo Club Jacket Front View",
    },
    {
      src: "/curvd_assets/pdp3/hero_2.webp",
      alt: "Polo Club Jacket Hood & Collar Detail",
    },
    {
      src: "/curvd_assets/pdp3/hero_3.webp",
      alt: "Polo Club Jacket Side Profile",
    },
    {
      src: "/curvd_assets/pdp3/hero_4.webp",
      alt: "Polo Club Jacket Fabric & Zip",
    },
    {
      src: "/curvd_assets/pdp3/hero_5.webp",
      alt: "Polo Club Jacket Interior Lining",
    },
    {
      src: "/curvd_assets/pdp3/hero_6.webp",
      alt: "Polo Club Jacket Back View",
    },
    {
      src: "/curvd_assets/pdp3/ZUaP3BY.jpg",
      alt: "Polo Club Jacket Full Fit View",
    },
    {
      src: "/curvd_assets/pdp3/XU52V4q.jpg",
      alt: "Polo Club Jacket Outdoor Angle",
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

          {/* ================= RIGHT COLUMN: BuyBox, CobraBundleOffer ================= */}
          <div className="w-full lg:w-[42%] xl:w-[40%] px-4 sm:px-0 py-6 sm:py-2 flex flex-col gap-4 lg:sticky lg:top-20 self-start">
            {/* 1. Main BuyBox */}
            <PoloBuyBox3 />

            {/* 2. COBRA Bundle Offer (Buy More Save More) */}
            <CobraBundleOffer />

            {/* 3. Real Customer Video Reviews */}
            <div className="w-full pt-1">
              <MetabolaeVideoReviews reviews={jacketVideoReviews} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
