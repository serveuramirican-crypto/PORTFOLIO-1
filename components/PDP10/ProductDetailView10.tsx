"use client";

import React from "react";
import { RevQuotesBar } from "../RevQuotesBar";
import { PoloHero10 } from "./PoloHero10";
import { DetailsTabs } from "../DetailsTabs";
import { MetabolaeVideoReviews, VideoReview } from "../MetabolaeHero/MetabolaeVideoReviews";
import { TrustSection } from "../TrustSection";
import { BleameUgcSection } from "../BleameSection/BleameUgcSection";
import { WhyWeMadeThis } from "../WhyWeMadeThis";
import { Top3Reasons10 } from "./Top3Reasons10";
import { RovenaReviewsSection10 } from "./RovenaReviewsSection10";
import { DesignedToFlatter } from "../DesignedToFlatter";
import { LovedByWomen10 } from "./LovedByWomen10";
import { CapriHeightGuide } from "../CapriHeightGuide";
import { OnePairEverywhere } from "../OnePairEverywhere";
import { SoComfortable10 } from "./SoComfortable10";
import { MidPageOffer } from "../MidPageOffer";
import { ComfortPromise } from "../ComfortPromise";
import { ComparisonTable } from "../ComparisonTable";
import { SecondaryTrustBar } from "../SecondaryTrustBar";
import { MarqueeBanner } from "../MarqueeBanner";
import { MetabolaeFaq10 } from "./MetabolaeFaq10";

const manVideoReviews: VideoReview[] = [
  {
    id: "man-v1",
    videoSrc: "/curvd_assets/pdp3/vsl_man_1.mp4",
    alt: "Polo Club Jacket Customer Video Review",
    title: "Real Customer Review & Fit",
    author: "Alexandre T.",
    role: "Verified Buyer",
    quote: "Incredible warmth without feeling heavy. The fit around the shoulders and waist is spot on!",
  },
];

export const ProductDetailView10: React.FC = () => {
  return (
    <div className="w-full bg-white">
      {/* 1. Review Quotes Top Bar */}
      <RevQuotesBar />

      {/* 2. Top Product Hero - Polo Club Ultralight Hooded Puffer Jacket */}
      <PoloHero10 />

      {/* 3. Interactive Tabs on the Left + Customer Review Video on the Right */}
      <DetailsTabs
        rightSlot={
          <div className="w-full flex flex-col items-stretch">
            <MetabolaeVideoReviews reviews={manVideoReviews} />
          </div>
        }
      />

      {/* 4. Trust Badges Bar */}
      <TrustSection />

      {/* 5. Bleame UGC Social Proof */}
      <BleameUgcSection />

      {/* 6. Why We Made This Quote Banner */}
      <WhyWeMadeThis />

      {/* 7. Top 3 Reasons Why Women Wear It On Repeat */}
      <Top3Reasons10 />

      {/* 8. Rovena "Nos Résultats Parlent d'Eux-Mêmes" Customer Testimonials & Stats */}
      <RovenaReviewsSection10 />

      {/* 9. Designed to: Feel good, Look good, Fit better */}
      <DesignedToFlatter />

      {/* 10. Loved By Women Of Every Shape & Lifestyle */}
      <LovedByWomen10 />

      {/* 11. Capri / Height Length Guide */}
      <CapriHeightGuide />

      {/* 12. One Pair Everywhere Marquee */}
      <OnePairEverywhere />

      {/* 13. So Comfortable */}
      <SoComfortable10 />

      {/* 14. Mid-page Offer Marquee */}
      <MidPageOffer />

      {/* 15. Our Comfort Promise */}
      <ComfortPromise />

      {/* 16. Comparison Table */}
      <ComparisonTable />

      {/* 17. Secondary Trust Bar */}
      <SecondaryTrustBar />

      {/* 18. Offer Marquee Banner */}
      <MarqueeBanner />

      {/* 19. Frequently Asked Questions */}
      <MetabolaeFaq10 />
    </div>
  );
};

