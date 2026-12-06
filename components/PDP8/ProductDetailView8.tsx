"use client";

import React from "react";
import { RevQuotesBar } from "../RevQuotesBar";
import { PoloHero8 } from "./PoloHero8";
import { DetailsTabs8 } from "./DetailsTabs8";
import { TrustSection } from "../TrustSection";
import { BleameUgcSection } from "../BleameSection/BleameUgcSection";
import { WhyWeMadeThis8 } from "./WhyWeMadeThis8";
import { Top3Reasons8 } from "./Top3Reasons8";
import { RovenaReviewsSection8 } from "./RovenaReviewsSection8";
import { DesignedToFlatter } from "../DesignedToFlatter";
import { LovedByWomen8 } from "./LovedByWomen8";
import { CapriHeightGuide8 } from "./CapriHeightGuide8";
import { OneDressEverywhere8 } from "./OneDressEverywhere8";
import { SoComfortable8 } from "./SoComfortable8";
import { MidPageOffer } from "../MidPageOffer";
import { ComfortPromise8 } from "./ComfortPromise8";
import { ComparisonTable8 } from "./ComparisonTable8";
import { SecondaryTrustBar } from "../SecondaryTrustBar";
import { MarqueeBanner } from "../MarqueeBanner";
import { MetabolaeFaq8 } from "./MetabolaeFaq8";

export const ProductDetailView8: React.FC = () => {
  return (
    <div className="w-full bg-white">
      {/* 1. Review Quotes Top Bar */}
      <RevQuotesBar />

      {/* 2. Top Product Hero - Printed Floral Kaftan Dress */}
      <PoloHero8 />

      {/* 3. Interactive Tabs centered */}
      <DetailsTabs8 />

      {/* 4. Trust Badges Bar */}
      <TrustSection />

      {/* 5. Bleame UGC Social Proof */}
      <BleameUgcSection />

      {/* 6. Why We Made This Quote Banner */}
      <WhyWeMadeThis8 />

      {/* 7. Top 3 Reasons Why Women Wear It On Repeat */}
      <Top3Reasons8 />

      {/* 8. Rovena "Nos Résultats Parlent d'Eux-Mêmes" Customer Testimonials & Stats */}
      <RovenaReviewsSection8 />

      {/* 9. Designed to: Feel good, Look good, Fit better */}
      <DesignedToFlatter />

      {/* 10. Loved By Women Of Every Shape & Lifestyle */}
      <LovedByWomen8 />

      {/* 11. Capri / Height Length Guide */}
      <CapriHeightGuide8 />

      {/* 12. One Dress Everywhere Marquee */}
      <OneDressEverywhere8 />

      {/* 13. So Comfortable */}
      <SoComfortable8 />

      {/* 14. Mid-page Offer Marquee */}
      <MidPageOffer />

      {/* 15. Our Comfort Promise */}
      <ComfortPromise8 />

      {/* 16. Comparison Table */}
      <ComparisonTable8 />

      {/* 17. Secondary Trust Bar */}
      <SecondaryTrustBar />

      {/* 18. Offer Marquee Banner */}
      <MarqueeBanner />

      {/* 19. Frequently Asked Questions */}
      <MetabolaeFaq8 />
    </div>
  );
};
