"use client";

import React from "react";
import { RevQuotesBar } from "../RevQuotesBar";
import { PoloHero3 } from "./PoloHero3";
import { DetailsTabs3 } from "./DetailsTabs3";
import { TrustSection } from "../TrustSection";
import { BleameUgcSection } from "../BleameSection/BleameUgcSection";
import { WhyWeMadeThis } from "../WhyWeMadeThis";
import { Top3Reasons3 } from "./Top3Reasons3";
import { RovenaReviewsSection } from "./RovenaReviewsSection";
import { DesignedToFlatter } from "../DesignedToFlatter";
import { LovedByWomen3 } from "./LovedByWomen3";
import { CapriHeightGuide3 } from "./CapriHeightGuide3";
import { OnePairEverywhere } from "../OnePairEverywhere";
import { SoComfortable3 } from "./SoComfortable3";
import { MidPageOffer } from "../MidPageOffer";
import { ComfortPromise3 } from "./ComfortPromise3";
import { ComparisonTable3 } from "./ComparisonTable3";
import { SecondaryTrustBar } from "../SecondaryTrustBar";
import { MarqueeBanner } from "../MarqueeBanner";
import { MetabolaeFaq3 } from "./MetabolaeFaq3";

export const ProductDetailView3: React.FC = () => {
  return (
    <div className="w-full bg-white">
      {/* 1. Review Quotes Top Bar */}
      <RevQuotesBar />

      {/* 2. Top Product Hero - Polo Club Ultralight Hooded Puffer Jacket */}
      <PoloHero3 />

      {/* 3. Interactive Tabs on the Left (Right video section removed as requested) */}
      <DetailsTabs3 />

      {/* 4. Trust Badges Bar */}
      <TrustSection />

      {/* 5. Look At How Others Are Loving Their Bleame */}
      <BleameUgcSection />

      {/* 6. Why We Made This Quote Banner */}
      <WhyWeMadeThis />

      {/* 7. Top 3 Reasons Why You'll Wear It Every Day */}
      <Top3Reasons3 />

      {/* 8. Rovena Customer Testimonials & Stats */}
      <RovenaReviewsSection />

      {/* 9. Designed to: Feel good, Look good, Fit better */}
      <DesignedToFlatter />

      {/* 10. Loved By Women Of Every Shape & Lifestyle */}
      <LovedByWomen3 />

      {/* 11. Capri / Height Length Guide */}
      <CapriHeightGuide3 />

      {/* 12. One Pair Everywhere Marquee */}
      <OnePairEverywhere />

      {/* 13. So Comfortable */}
      <SoComfortable3 />

      {/* 14. Mid-page Offer Marquee */}
      <MidPageOffer />

      {/* 15. Our Comfort Promise */}
      <ComfortPromise3 />

      {/* 16. Comparison Table */}
      <ComparisonTable3 />

      {/* 17. Secondary Trust Bar */}
      <SecondaryTrustBar />

      {/* 18. Offer Marquee Banner */}
      <MarqueeBanner />

      {/* 19. Frequently Asked Questions */}
      <MetabolaeFaq3 />
    </div>
  );
};
