"use client";

import React from "react";
import { PoloGallery } from "../PoloHero/PoloGallery";
import { PoloBuyBox4 } from "./PoloBuyBox4";
import { MetabolaeBundleOffer } from "../PoloHero/MetabolaeBundleOffer";
import { MetabolaeVideoReviews, VideoReview } from "../MetabolaeHero/MetabolaeVideoReviews";

export const PoloHero4: React.FC = () => {
  const images = [
    {
      src: "/curvd_assets/pdp4/hero_1.webp",
      alt: "Polo Club Jacket Stone Taupe Flat Lay",
    },
    {
      src: "/curvd_assets/pdp4/hero_2.webp",
      alt: "Polo Club Jacket Stone Taupe Back View",
    },
    {
      src: "/curvd_assets/pdp4/hero_3.webp",
      alt: "Polo Club Jacket Stone Taupe Front View",
    },
    {
      src: "/curvd_assets/pdp4/hero_4.webp",
      alt: "Polo Club Jacket Collar & Chest Detail",
    },
    {
      src: "/curvd_assets/pdp4/hero_5.webp",
      alt: "Polo Club Jacket Interior Lining",
    },
    {
      src: "/curvd_assets/pdp4/hero_6.webp",
      alt: "Polo Club Jacket Sleeve Logo Badge",
    },
    {
      src: "/curvd_assets/pdp4/hero_7.webp",
      alt: "Polo Club Jacket Back Flat Lay",
    },
  ];

  const tateVideoReviews: VideoReview[] = [
    {
      id: "tate-v1",
      videoSrc: "/curvd_assets/pdp4/vsl_tate_1.mp4",
      alt: "Customer review video 1",
      title: "Real Customer Review & Fit",
      author: "Thomas B.",
      role: "Verified Buyer",
      quote: "The warmth and fit are incredible. The Stone Taupe color goes with literally everything!",
    },
    {
      id: "tate-v2",
      videoSrc: "/curvd_assets/pdp4/vsl_tate_1.mp4",
      alt: "Customer review video 2",
      title: "Quality & Wind Protection",
      author: "David R.",
      role: "Verified Buyer",
      quote: "Zippers and stitching feel high luxury. Super lightweight yet completely blocks the wind.",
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

          {/* ================= RIGHT COLUMN: BuyBox, MetabolaeBundleOffer, Video Reviews ================= */}
          <div className="w-full lg:w-[42%] xl:w-[40%] px-4 sm:px-0 py-6 sm:py-2 flex flex-col gap-4 lg:sticky lg:top-20 self-start">
            {/* 1. Main BuyBox */}
            <PoloBuyBox4 />

            {/* 2. Metabolae Bundle Offer */}
            <MetabolaeBundleOffer />

            {/* 3. "What our customers are saying:" Video Reviews with Tate VSL Video */}
            <div className="w-full pt-1">
              <MetabolaeVideoReviews reviews={tateVideoReviews} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
