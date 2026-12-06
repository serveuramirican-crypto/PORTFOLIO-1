"use client";

import React from "react";
import { RevQuotesBar } from "../RevQuotesBar";
import { PoloHero7 } from "./PoloHero7";
import { DetailsTabs7 } from "./DetailsTabs7";
import { TrustSection } from "../TrustSection";
import { BleameUgcSection } from "../BleameSection/BleameUgcSection";
import { WhyWeMadeThis } from "../WhyWeMadeThis";
import { Top3Reasons7 } from "./Top3Reasons7";
import { RovenaReviewsSection7 } from "./RovenaReviewsSection7";
import { DesignedToFlatter } from "../DesignedToFlatter";
import { LovedByWomen7 } from "./LovedByWomen7";
import { CapriHeightGuide7 } from "./CapriHeightGuide7";
import { OnePairEverywhere } from "../OnePairEverywhere";
import { SoComfortable7 } from "./SoComfortable7";
import { MidPageOffer } from "../MidPageOffer";
import { ComfortPromise7 } from "./ComfortPromise7";
import { ComparisonTable7 } from "./ComparisonTable7";
import { SecondaryTrustBar } from "../SecondaryTrustBar";
import { MarqueeBanner } from "../MarqueeBanner";
import { MetabolaeFaq7 } from "./MetabolaeFaq7";

export const ProductDetailView7: React.FC = () => {
  return (
    <div className="w-full bg-white">
      {/* 1. Review Quotes Top Bar */}
      <RevQuotesBar />

      {/* 2. Top Product Hero - Ensemble Pyjama 2 Pièces */}
      <PoloHero7 />

      {/* 3. Interactive Tabs centered */}
      <DetailsTabs7 />

      {/* 4. Trust Badges Bar */}
      <TrustSection />

      {/* 5. Bleame UGC Social Proof */}
      <BleameUgcSection />

      {/* 6. Why We Made This Quote Banner */}
      <WhyWeMadeThis />

      {/* 7. Top 3 Reasons Why Women Wear It On Repeat */}
      <Top3Reasons7 />

      {/* 8. Rovena Customer Testimonials & Stats */}
      <RovenaReviewsSection7 />

      {/* 9. Designed to: Feel good, Look good, Fit better */}
      <DesignedToFlatter />

      {/* 10. Loved By Women Of Every Shape & Lifestyle */}
      <LovedByWomen7 />

      {/* 11. Capri / Height Length Guide */}
      <CapriHeightGuide7 />

      {/* 12. One Pair Everywhere Marquee */}
      <OnePairEverywhere />

      {/* 13. So Comfortable */}
      <SoComfortable7 />

      {/* 14. Mid-page Offer Marquee */}
      <MidPageOffer />

      {/* 15. Our Comfort Promise */}
      <ComfortPromise7 />

      {/* 16. Comparison Table */}
      <ComparisonTable7 />

      {/* 17. Secondary Trust Bar */}
      <SecondaryTrustBar />

      {/* 18. Offer Marquee Banner */}
      <MarqueeBanner />

      {/* 19. Frequently Asked Questions */}
      <MetabolaeFaq7 />
    </div>
  );
};
