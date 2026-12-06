"use client";

import React from "react";
import { RevQuotesBar } from "../RevQuotesBar";
import { PoloHero6 } from "./PoloHero6";
import { DetailsTabs6 } from "./DetailsTabs6";
import { TrustSection } from "../TrustSection";
import { BleameUgcSection } from "../BleameSection/BleameUgcSection";
import { WhyWeMadeThis } from "../WhyWeMadeThis";
import { Top3Reasons6 } from "./Top3Reasons6";
import { RovenaReviewsSection6 } from "./RovenaReviewsSection6";
import { DesignedToFlatter } from "../DesignedToFlatter";
import { LovedByWomen6 } from "./LovedByWomen6";
import { CapriHeightGuide6 } from "./CapriHeightGuide6";
import { OnePairEverywhere } from "../OnePairEverywhere";
import { SoComfortable6 } from "./SoComfortable6";
import { MidPageOffer } from "../MidPageOffer";
import { ComfortPromise6 } from "./ComfortPromise6";
import { ComparisonTable6 } from "./ComparisonTable6";
import { SecondaryTrustBar } from "../SecondaryTrustBar";
import { MarqueeBanner } from "../MarqueeBanner";
import { MetabolaeFaq6 } from "./MetabolaeFaq6";

export const ProductDetailView6: React.FC = () => {
  return (
    <div className="w-full bg-white">
      {/* 1. Review Quotes Top Bar */}
      <RevQuotesBar />

      {/* 2. Top Product Hero - Polo Club Ultralight Hooded Puffer Jacket */}
      <PoloHero6 />

      {/* 3. Interactive Tabs on the Left (Right video section removed) */}
      <DetailsTabs6 />

      {/* 4. Trust Badges Bar */}
      <TrustSection />

      {/* 5. Bleame UGC Social Proof */}
      <BleameUgcSection />

      {/* 6. Why We Made This Quote Banner */}
      <WhyWeMadeThis />

      {/* 7. Top 3 Reasons Why Women Wear It On Repeat */}
      <Top3Reasons6 />

      {/* 8. Rovena "Nos Résultats Parlent d'Eux-Mêmes" Customer Testimonials & Stats */}
      <RovenaReviewsSection6 />

      {/* 9. Designed to: Feel good, Look good, Fit better */}
      <DesignedToFlatter />

      {/* 10. Loved By Women Of Every Shape & Lifestyle */}
      <LovedByWomen6 />

      {/* 11. Capri / Height Length Guide */}
      <CapriHeightGuide6 />

      {/* 12. One Pair Everywhere Marquee */}
      <OnePairEverywhere />

      {/* 13. So Comfortable */}
      <SoComfortable6 />

      {/* 14. Mid-page Offer Marquee */}
      <MidPageOffer />

      {/* 15. Our Comfort Promise */}
      <ComfortPromise6 />

      {/* 16. Comparison Table */}
      <ComparisonTable6 />

      {/* 17. Secondary Trust Bar */}
      <SecondaryTrustBar />

      {/* 18. Offer Marquee Banner */}
      <MarqueeBanner />

      {/* 19. Frequently Asked Questions */}
      <MetabolaeFaq6 />
    </div>
  );
};

