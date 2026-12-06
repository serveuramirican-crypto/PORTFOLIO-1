"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useCart } from "../CartContext";

export type TierType = "A" | "B" | "C";

interface VariantState {
  color: string;
  size: string;
}

export const CobraBundleOffer8: React.FC = () => {
  const { addItem } = useCart();
  const [selectedTier, setSelectedTier] = useState<TierType>("A");

  // Variant selections for each tier
  const [tierAVariants, setTierAVariants] = useState<VariantState[]>([
    { color: "black", size: "s" },
  ]);

  const [tierBVariants, setTierBVariants] = useState<VariantState[]>([
    { color: "black", size: "s" },
    { color: "black", size: "s" },
  ]);
  const [giftWatchSize, setGiftWatchSize] = useState<string>("S");

  const [tierCVariants, setTierCVariants] = useState<VariantState[]>([
    { color: "BLACK", size: "S" },
    { color: "BLACK", size: "S" },
    { color: "BLACK", size: "S" },
  ]);

  const tierPrices = {
    A: { price: "425.00 dh", originalPrice: "500.00 dh", numPrice: 425 },
    B: { price: "850.00 dh", originalPrice: "1000.00 dh", numPrice: 850 },
    C: { price: "1275.00 dh", originalPrice: "1500.00 dh", numPrice: 1275 },
  };

  const handleAddToCart = () => {
    const tier = tierPrices[selectedTier];
    addItem({
      id: `disvitas-pdp8-${selectedTier.toLowerCase()}`,
      title: `Printed Kaftan Dress - DISVITAS ${selectedTier}`,
      variantTitle: `Pack ${selectedTier}`,
      price: tier.numPrice,
      originalPrice: parseFloat(tier.originalPrice.replace(" dh", "")),
      quantity: 1,
      image: "https://cdn.gorillareign.site/storage/v1/object/public/products/product-images/d52e69f0-c938-40a0-8667-944c4c5d6f69/1792706933503-26wspr_d1521_pnk_v1_658d66d4-2215-4a35-a-f93c0a.jpg",
    });
  };

  const handleOrderNow = () => {
    handleAddToCart();
    // Scroll or trigger checkout
    const checkoutEl = document.getElementById("checkout");
    if (checkoutEl) {
      checkoutEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full flex flex-col font-sans pt-1">
      {/* Container matching COBRA live preview */}
      <div className="w-full bg-white rounded-3xl p-5 shadow-xl shadow-slate-200/50 border border-slate-100/90 relative transition-all duration-300">
        
        {/* Header: LOW STOCK - SELLING FAST */}
        <div className="flex items-center justify-center gap-3 mb-5 w-full">
          <div className="flex-1 h-[1.5px] bg-gray-200" />
          <h2 className="text-xs md:text-sm font-black uppercase tracking-[0.12em] text-center shrink-0 px-2 text-black">
            Low Stock - Selling Fast
          </h2>
          <div className="flex-1 h-[1.5px] bg-gray-200" />
        </div>

        {/* Tiers List */}
        <div className="relative space-y-3.5">
          <div className="space-y-3">
            
            {/* ================= TIER A ================= */}
            <div
              onClick={() => setSelectedTier("A")}
              className="cursor-pointer transition-all duration-300 relative"
              style={{
                borderRadius: "0px",
                border: selectedTier === "A" ? "2px solid rgb(120, 53, 15)" : "2px solid rgb(241, 245, 249)",
                backgroundColor: selectedTier === "A" ? "rgb(255, 255, 255)" : "rgb(254, 243, 199)",
                padding: "10px",
                boxShadow:
                  selectedTier === "A"
                    ? "rgba(0, 0, 0, 0.07) 0px 10px 20px -3px, rgba(0, 0, 0, 0.03) 0px 4px 6px -2px"
                    : "none",
              }}
            >
              <div className="transition-all duration-300">
                {/* Most Popular Badge */}
                <div
                  className="absolute -top-2.5 right-3 px-2.5 py-0.5 rounded-full text-[8.5px] font-black uppercase tracking-widest shadow-sm z-10"
                  style={{ backgroundColor: "rgb(120, 53, 15)", color: "rgb(255, 255, 255)" }}
                >
                  Most Popular A
                </div>

                <div className="flex items-center gap-2.5">
                  {/* Radio indicator */}
                  <div
                    className="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0"
                    style={{
                      borderColor: selectedTier === "A" ? "rgb(120, 53, 15)" : "rgb(203, 213, 225)",
                    }}
                  >
                    {selectedTier === "A" && (
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: "rgb(120, 53, 15)" }}
                      />
                    )}
                  </div>

                  {/* Product Image */}
                  <div className="shrink-0">
                    <img
                      src="https://cdn.gorillareign.site/storage/v1/object/public/products/product-images/d52e69f0-c938-40a0-8667-944c4c5d6f69/1792706933503-26wspr_d1521_pnk_v1_658d66d4-2215-4a35-a-f93c0a.jpg"
                      alt="DISVITAS A"
                      className="object-contain w-11 h-11 rounded-lg border border-gray-100"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 pr-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-xs leading-tight uppercase text-[rgb(26,26,26)]">
                        DISVITAS A
                      </span>
                      <span
                        className="text-[9px] border px-1.5 py-0.5 rounded font-bold"
                        style={{
                          borderColor: "rgb(120, 53, 15)",
                          color: "rgb(120, 53, 15)",
                          backgroundColor: "rgba(0, 0, 0, 0.03)",
                        }}
                      >
                        ORIGINAL A
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <span
                        className="text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider text-white shadow-xs"
                        style={{ backgroundColor: "rgb(120, 53, 15)" }}
                      >
                        15% OFF
                      </span>
                    </div>
                    <p className="text-[9px] mt-0.5 font-medium leading-tight text-[rgb(217,119,6)]">
                      NYAAH A
                    </p>
                  </div>

                  {/* Pricing */}
                  <div className="text-right shrink-0">
                    <p className="font-black text-xs md:text-sm text-[rgb(26,26,26)]">
                      425.00 dh
                    </p>
                    <p className="text-[9px] line-through font-medium text-[rgb(107,114,128)]">
                      500.00 dh
                    </p>
                  </div>
                </div>

                {/* Expanded Variant Selectors when A is selected */}
                {selectedTier === "A" && (
                  <div className="mt-2.5 pt-2.5 border-t border-gray-100/80 space-y-2">
                    <div className="bg-gray-50/70 p-2 rounded-xl border border-gray-100/60">
                      <div className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">
                        Article #1
                      </div>
                      <div className="flex flex-wrap gap-x-2 gap-y-1">
                        <div className="flex-1 min-w-[70px]">
                          <div className="text-[7.5px] font-black text-gray-500 uppercase tracking-tighter mb-0.5 ml-0.5">
                            couleur
                          </div>
                          <div className="relative">
                            <select
                              value={tierAVariants[0].color}
                              onChange={(e) =>
                                setTierAVariants([{ ...tierAVariants[0], color: e.target.value }])
                              }
                              className="w-full bg-white border border-gray-200 rounded-lg px-2 py-1 text-[9px] font-bold text-gray-900 outline-none focus:border-gray-400 transition-all appearance-none cursor-pointer shadow-xs pr-4"
                            >
                              <option value="black">black</option>
                              <option value="whote">whote</option>
                            </select>
                            <div className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                              <svg width="7" height="4" viewBox="0 0 10 6" fill="none">
                                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                          </div>
                        </div>

                        <div className="flex-1 min-w-[70px]">
                          <div className="text-[7.5px] font-black text-gray-500 uppercase tracking-tighter mb-0.5 ml-0.5">
                            size
                          </div>
                          <div className="relative">
                            <select
                              value={tierAVariants[0].size}
                              onChange={(e) =>
                                setTierAVariants([{ ...tierAVariants[0], size: e.target.value }])
                              }
                              className="w-full bg-white border border-gray-200 rounded-lg px-2 py-1 text-[9px] font-bold text-gray-900 outline-none focus:border-gray-400 transition-all appearance-none cursor-pointer shadow-xs pr-4"
                            >
                              <option value="s">s</option>
                              <option value="m">m</option>
                              <option value="l">l</option>
                            </select>
                            <div className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                              <svg width="7" height="4" viewBox="0 0 10 6" fill="none">
                                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Free Shipping Badge */}
                <div
                  className="mt-2 flex items-center gap-1.5 px-2 py-1 rounded-lg w-fit shadow-2xs border border-black/5"
                  style={{
                    backgroundColor: "rgb(255, 255, 255)",
                    color: selectedTier === "A" ? "rgb(69, 82, 55)" : "rgb(55, 65, 81)",
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                    <path d="M15 18H9" />
                    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                    <circle cx="17" cy="18" r="2" />
                    <circle cx="7" cy="18" r="2" />
                  </svg>
                  <span className="text-[7.5px] font-black uppercase tracking-wider">
                    LIVRAISON GRATUT A
                  </span>
                </div>
              </div>
            </div>

            {/* ================= TIER B ================= */}
            <div
              onClick={() => setSelectedTier("B")}
              className="cursor-pointer transition-all duration-300 relative"
              style={{
                borderRadius: "0px",
                border: selectedTier === "B" ? "2px solid rgb(120, 53, 15)" : "2px solid rgb(241, 245, 249)",
                backgroundColor: selectedTier === "B" ? "rgb(255, 255, 255)" : "rgb(254, 243, 199)",
                padding: "10px",
                boxShadow:
                  selectedTier === "B"
                    ? "rgba(0, 0, 0, 0.07) 0px 10px 20px -3px, rgba(0, 0, 0, 0.03) 0px 4px 6px -2px"
                    : "none",
              }}
            >
              <div className="transition-all duration-300">
                {/* Most Popular Badge */}
                <div
                  className="absolute -top-2.5 right-3 px-2.5 py-0.5 rounded-full text-[8.5px] font-black uppercase tracking-widest shadow-sm z-10"
                  style={{ backgroundColor: "rgb(120, 53, 15)", color: "rgb(255, 255, 255)" }}
                >
                  Most Popular B
                </div>

                <div className="flex items-center gap-2.5">
                  {/* Radio indicator */}
                  <div
                    className="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0"
                    style={{
                      borderColor: selectedTier === "B" ? "rgb(120, 53, 15)" : "rgb(203, 213, 225)",
                    }}
                  >
                    {selectedTier === "B" && (
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: "rgb(120, 53, 15)" }}
                      />
                    )}
                  </div>

                  {/* Product Image */}
                  <div className="shrink-0">
                    <img
                      src="https://cdn.gorillareign.site/storage/v1/object/public/products/product-images/d52e69f0-c938-40a0-8667-944c4c5d6f69/1792706933503-26wspr_d1521_pnk_v1_658d66d4-2215-4a35-a-f93c0a.jpg"
                      alt="DISVITAS B"
                      className="object-contain w-11 h-11 rounded-lg border border-gray-100"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 pr-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-xs leading-tight uppercase text-[rgb(26,26,26)]">
                        DISVITAS B
                      </span>
                      <span
                        className="text-[9px] border px-1.5 py-0.5 rounded font-bold"
                        style={{
                          borderColor: "rgb(120, 53, 15)",
                          color: "rgb(120, 53, 15)",
                          backgroundColor: "rgba(0, 0, 0, 0.03)",
                        }}
                      >
                        ORIGIANL B
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <span
                        className="text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider text-white shadow-xs"
                        style={{ backgroundColor: "rgb(120, 53, 15)" }}
                      >
                        15% OFF
                      </span>
                    </div>
                    <p className="text-[9px] mt-0.5 font-medium leading-tight text-[rgb(217,119,6)]">
                      NYAAH B
                    </p>
                  </div>

                  {/* Pricing */}
                  <div className="text-right shrink-0">
                    <p className="font-black text-xs md:text-sm text-[rgb(26,26,26)]">
                      850.00 dh
                    </p>
                    <p className="text-[9px] line-through font-medium text-[rgb(107,114,128)]">
                      1000.00 dh
                    </p>
                  </div>
                </div>

                {/* Expanded Variant Selectors when B is selected */}
                {selectedTier === "B" && (
                  <div className="mt-2.5 pt-2.5 border-t border-gray-100/80 space-y-2">
                    {/* Article #1 */}
                    <div className="bg-gray-50/70 p-2 rounded-xl border border-gray-100/60">
                      <div className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">
                        Article #1
                      </div>
                      <div className="flex flex-wrap gap-x-2 gap-y-1">
                        <div className="flex-1 min-w-[70px]">
                          <div className="text-[7.5px] font-black text-gray-500 uppercase tracking-tighter mb-0.5 ml-0.5">
                            couleur
                          </div>
                          <div className="relative">
                            <select
                              value={tierBVariants[0].color}
                              onChange={(e) =>
                                setTierBVariants([
                                  { ...tierBVariants[0], color: e.target.value },
                                  tierBVariants[1],
                                ])
                              }
                              className="w-full bg-white border border-gray-200 rounded-lg px-2 py-1 text-[9px] font-bold text-gray-900 outline-none focus:border-gray-400 transition-all appearance-none cursor-pointer shadow-xs pr-4"
                            >
                              <option value="black">black</option>
                              <option value="whote">whote</option>
                            </select>
                            <div className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                              <svg width="7" height="4" viewBox="0 0 10 6" fill="none">
                                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                          </div>
                        </div>

                        <div className="flex-1 min-w-[70px]">
                          <div className="text-[7.5px] font-black text-gray-500 uppercase tracking-tighter mb-0.5 ml-0.5">
                            size
                          </div>
                          <div className="relative">
                            <select
                              value={tierBVariants[0].size}
                              onChange={(e) =>
                                setTierBVariants([
                                  { ...tierBVariants[0], size: e.target.value },
                                  tierBVariants[1],
                                ])
                              }
                              className="w-full bg-white border border-gray-200 rounded-lg px-2 py-1 text-[9px] font-bold text-gray-900 outline-none focus:border-gray-400 transition-all appearance-none cursor-pointer shadow-xs pr-4"
                            >
                              <option value="s">s</option>
                              <option value="m">m</option>
                              <option value="l">l</option>
                            </select>
                            <div className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                              <svg width="7" height="4" viewBox="0 0 10 6" fill="none">
                                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Article #2 */}
                    <div className="bg-gray-50/70 p-2 rounded-xl border border-gray-100/60">
                      <div className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">
                        Article #2
                      </div>
                      <div className="flex flex-wrap gap-x-2 gap-y-1">
                        <div className="flex-1 min-w-[70px]">
                          <div className="text-[7.5px] font-black text-gray-500 uppercase tracking-tighter mb-0.5 ml-0.5">
                            couleur
                          </div>
                          <div className="relative">
                            <select
                              value={tierBVariants[1].color}
                              onChange={(e) =>
                                setTierBVariants([
                                  tierBVariants[0],
                                  { ...tierBVariants[1], color: e.target.value },
                                ])
                              }
                              className="w-full bg-white border border-gray-200 rounded-lg px-2 py-1 text-[9px] font-bold text-gray-900 outline-none focus:border-gray-400 transition-all appearance-none cursor-pointer shadow-xs pr-4"
                            >
                              <option value="black">black</option>
                              <option value="whote">whote</option>
                            </select>
                            <div className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                              <svg width="7" height="4" viewBox="0 0 10 6" fill="none">
                                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                          </div>
                        </div>

                        <div className="flex-1 min-w-[70px]">
                          <div className="text-[7.5px] font-black text-gray-500 uppercase tracking-tighter mb-0.5 ml-0.5">
                            size
                          </div>
                          <div className="relative">
                            <select
                              value={tierBVariants[1].size}
                              onChange={(e) =>
                                setTierBVariants([
                                  tierBVariants[0],
                                  { ...tierBVariants[1], size: e.target.value },
                                ])
                              }
                              className="w-full bg-white border border-gray-200 rounded-lg px-2 py-1 text-[9px] font-bold text-gray-900 outline-none focus:border-gray-400 transition-all appearance-none cursor-pointer shadow-xs pr-4"
                            >
                              <option value="s">s</option>
                              <option value="m">m</option>
                              <option value="l">l</option>
                            </select>
                            <div className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                              <svg width="7" height="4" viewBox="0 0 10 6" fill="none">
                                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Free Shipping Badge */}
                <div
                  className="mt-2 flex items-center gap-1.5 px-2 py-1 rounded-lg w-fit shadow-2xs border border-black/5"
                  style={{
                    backgroundColor: "rgb(255, 255, 255)",
                    color: "rgb(55, 65, 81)",
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                    <path d="M15 18H9" />
                    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                    <circle cx="17" cy="18" r="2" />
                    <circle cx="7" cy="18" r="2" />
                  </svg>
                  <span className="text-[7.5px] font-black uppercase tracking-wider">
                    LIVRAISON GRATUT B
                  </span>
                </div>

                {/* Gift Section for Tier B */}
                {selectedTier === "B" ? (
                  /* Expanded Gift Box */
                  <div className="relative transition-all duration-300" style={{ margin: "10px -10px -10px" }}>
                    <div className="relative flex items-center justify-center z-10">
                      <div className="w-full h-[1px]" style={{ backgroundColor: "rgba(0, 0, 0, 0.25)" }} />
                      <div
                        className="absolute w-5 h-5 rounded-full flex items-center justify-center text-white shadow-xs z-20"
                        style={{ backgroundColor: "rgb(0, 0, 0)" }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14" />
                          <path d="M12 5v14" />
                        </svg>
                      </div>
                    </div>

                    <div
                      className="flex items-center justify-between gap-3 pt-3.5 pb-3 px-3.5"
                      style={{
                        backgroundColor: "rgb(241, 207, 231)",
                        borderBottomLeftRadius: "0px",
                        borderBottomRightRadius: "0px",
                      }}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-10 h-11 bg-white rounded-lg border border-black/5 flex items-center justify-center p-0.5 shrink-0 overflow-hidden shadow-2xs">
                          <img
                            src="/curvd_assets/pdp3/nyaah_watch.png"
                            alt="NYAAH WATCH"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="flex flex-col min-w-0 justify-center">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <span
                              className="px-1.5 py-0.5 rounded-[4px] text-[8.5px] font-black uppercase tracking-wider shrink-0 leading-none"
                              style={{ backgroundColor: "rgba(0, 0, 0, 0.094)", color: "rgb(0, 0, 0)" }}
                            >
                              1x
                            </span>
                            <span className="text-[10px] md:text-[10.5px] font-bold uppercase tracking-tight truncate leading-none text-gray-800">
                              NYAAH WATCH
                            </span>
                          </div>
                          <div className="mt-1.5 relative inline-flex items-center">
                            <div
                              className="flex items-center justify-between gap-3 px-2.5 py-0.5 rounded-[6px] border bg-white shadow-2xs cursor-pointer"
                              style={{ borderColor: "rgba(0, 0, 0, 0.333)" }}
                            >
                              <select
                                value={giftWatchSize}
                                onChange={(e) => setGiftWatchSize(e.target.value)}
                                className="text-[9px] font-bold text-gray-800 bg-transparent outline-none cursor-pointer pr-1"
                              >
                                <option value="S">S</option>
                                <option value="M">M</option>
                                <option value="L">L</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-end shrink-0 justify-center">
                        <span
                          className="px-3.5 py-1 rounded-full text-[9px] md:text-[9.5px] font-black uppercase tracking-wider text-white shadow-xs"
                          style={{ backgroundColor: "rgb(0, 0, 0)" }}
                        >
                          +1 FREE GIFT X
                        </span>
                        <span className="text-[9.5px] md:text-[10px] font-bold line-through text-gray-400 mt-1">
                          150.00 dh
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Compact Gift Bar when Tier B is unselected */
                  <div
                    className="flex items-center justify-between transition-all duration-300"
                    style={{
                      margin: "8px -10px -10px",
                      padding: "9px 14px",
                      backgroundColor: "rgb(241, 207, 231)",
                      borderBottomLeftRadius: "0px",
                      borderBottomRightRadius: "0px",
                    }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-6 h-6 rounded-md bg-white shadow-2xs flex items-center justify-center shrink-0 text-xs">
                        🎁
                      </div>
                      <span className="text-[10px] md:text-[10.5px] font-black uppercase tracking-tight truncate text-black">
                        +1 FREE GIFT X
                      </span>
                    </div>
                    <span className="text-[10px] md:text-[10.5px] font-bold shrink-0 ml-2 text-black">
                      150.00 dh
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* ================= TIER C ================= */}
            <div
              onClick={() => setSelectedTier("C")}
              className="cursor-pointer transition-all duration-300 relative"
              style={{
                borderRadius: "0px",
                border: selectedTier === "C" ? "2px solid rgb(120, 53, 15)" : "2px solid rgb(241, 245, 249)",
                backgroundColor: selectedTier === "C" ? "rgb(255, 255, 255)" : "rgb(254, 243, 199)",
                padding: "10px",
                boxShadow:
                  selectedTier === "C"
                    ? "rgba(0, 0, 0, 0.07) 0px 10px 20px -3px, rgba(0, 0, 0, 0.03) 0px 4px 6px -2px"
                    : "none",
              }}
            >
              <div className="transition-all duration-300">
                {/* Most Popular Badge */}
                <div
                  className="absolute -top-2.5 right-3 px-2.5 py-0.5 rounded-full text-[8.5px] font-black uppercase tracking-widest shadow-sm z-10"
                  style={{ backgroundColor: "rgb(120, 53, 15)", color: "rgb(255, 255, 255)" }}
                >
                  Most Popular C
                </div>

                <div className="flex items-center gap-2.5">
                  {/* Radio indicator */}
                  <div
                    className="w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0"
                    style={{
                      borderColor: selectedTier === "C" ? "rgb(120, 53, 15)" : "rgb(203, 213, 225)",
                    }}
                  >
                    {selectedTier === "C" && (
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: "rgb(120, 53, 15)" }}
                      />
                    )}
                  </div>

                  {/* Product Image */}
                  <div className="shrink-0">
                    <img
                      src="https://cdn.gorillareign.site/storage/v1/object/public/products/product-images/d52e69f0-c938-40a0-8667-944c4c5d6f69/1792706933503-26wspr_d1521_pnk_v1_658d66d4-2215-4a35-a-f93c0a.jpg"
                      alt="DISVITAS C"
                      className="object-contain w-11 h-11 rounded-lg border border-gray-100"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 pr-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-xs leading-tight uppercase text-[rgb(26,26,26)]">
                        DISVITAS C
                      </span>
                      <span
                        className="text-[9px] border px-1.5 py-0.5 rounded font-bold"
                        style={{
                          borderColor: "rgb(120, 53, 15)",
                          color: "rgb(120, 53, 15)",
                          backgroundColor: "rgba(0, 0, 0, 0.03)",
                        }}
                      >
                        ORIGINAL C
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <span
                        className="text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider text-white shadow-xs"
                        style={{ backgroundColor: "rgb(120, 53, 15)" }}
                      >
                        15% OFF
                      </span>
                    </div>
                    <p className="text-[9px] mt-0.5 font-medium leading-tight text-[rgb(217,119,6)]">
                      NYAAH C
                    </p>
                  </div>

                  {/* Pricing */}
                  <div className="text-right shrink-0">
                    <p className="font-black text-xs md:text-sm text-[rgb(26,26,26)]">
                      1275.00 dh
                    </p>
                    <p className="text-[9px] line-through font-medium text-[rgb(107,114,128)]">
                      1500.00 dh
                    </p>
                  </div>
                </div>

                {/* Expanded Variant Selectors when C is selected */}
                {selectedTier === "C" && (
                  <div className="mt-2.5 pt-2.5 border-t border-gray-100/80 space-y-2">
                    {[0, 1, 2].map((idx) => (
                      <div key={idx} className="bg-gray-50/70 p-2 rounded-xl border border-gray-100/60">
                        <div className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">
                          Article #{idx + 1}
                        </div>
                        <div className="flex flex-wrap gap-x-2 gap-y-1">
                          <div className="flex-1 min-w-[70px]">
                            <div className="text-[7.5px] font-black text-gray-500 uppercase tracking-tighter mb-0.5 ml-0.5">
                              couleur
                            </div>
                            <div className="relative">
                              <select
                                value={tierCVariants[idx].color}
                                onChange={(e) => {
                                  const updated = [...tierCVariants];
                                  updated[idx].color = e.target.value;
                                  setTierCVariants(updated);
                                }}
                                className="w-full bg-white border border-gray-200 rounded-lg px-2 py-1 text-[9px] font-bold text-gray-900 outline-none focus:border-gray-400 transition-all appearance-none cursor-pointer shadow-xs pr-4"
                              >
                                <option value="BLACK">BLACK</option>
                                <option value="WHOTE">WHOTE</option>
                              </select>
                              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                                <svg width="7" height="4" viewBox="0 0 10 6" fill="none">
                                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>

                          <div className="flex-1 min-w-[70px]">
                            <div className="text-[7.5px] font-black text-gray-500 uppercase tracking-tighter mb-0.5 ml-0.5">
                              size
                            </div>
                            <div className="relative">
                              <select
                                value={tierCVariants[idx].size}
                                onChange={(e) => {
                                  const updated = [...tierCVariants];
                                  updated[idx].size = e.target.value;
                                  setTierCVariants(updated);
                                }}
                                className="w-full bg-white border border-gray-200 rounded-lg px-2 py-1 text-[9px] font-bold text-gray-900 outline-none focus:border-gray-400 transition-all appearance-none cursor-pointer shadow-xs pr-4"
                              >
                                <option value="S">S</option>
                                <option value="M">M</option>
                                <option value="L">L</option>
                              </select>
                              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                                <svg width="7" height="4" viewBox="0 0 10 6" fill="none">
                                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Free Shipping Badge */}
                <div
                  className="mt-2 flex items-center gap-1.5 px-2 py-1 rounded-lg w-fit shadow-2xs border border-black/5"
                  style={{
                    backgroundColor: "rgb(255, 255, 255)",
                    color: "rgb(55, 65, 81)",
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                    <path d="M15 18H9" />
                    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                    <circle cx="17" cy="18" r="2" />
                    <circle cx="7" cy="18" r="2" />
                  </svg>
                  <span className="text-[7.5px] font-black uppercase tracking-wider">
                    LIVRAISON GRATUT C
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="mt-5 space-y-2.5">
            <button
              type="button"
              onClick={handleOrderNow}
              className="w-full py-3.5 rounded-none text-white font-black text-xs md:text-sm uppercase tracking-wider shadow-lg shadow-gray-200/50 transition-all active:scale-[0.98] hover:opacity-95 flex items-center justify-center gap-2 cursor-pointer"
              style={{
                backgroundColor: "rgb(120, 53, 15)",
                color: "rgb(255, 255, 255)",
              }}
            >
              COMMANDER MAINTENANT — {tierPrices[selectedTier].price.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={handleAddToCart}
              className="w-full py-3 rounded-none font-black text-xs uppercase tracking-wider transition-all active:scale-[0.98] hover:bg-gray-50 border-2 cursor-pointer"
              style={{
                borderColor: "rgb(120, 53, 15)",
                color: "rgb(120, 53, 15)",
              }}
            >
              AJOUTER AU PANIER
            </button>
          </div>

          {/* Bottom notice: LIVRAISON GRATUIT AU MAROC */}
          <div className="flex items-center justify-center gap-2.5 mt-3.5 w-full">
            <div className="flex-1 h-[1px] bg-gray-200" />
            <p className="text-[9px] text-center text-gray-400 font-medium whitespace-nowrap px-1 uppercase tracking-wider">
              LIVRASON GRATUIT AU MAROC
            </p>
            <div className="flex-1 h-[1px] bg-gray-200" />
          </div>

        </div>
      </div>

      {/* ================= REASSURANCE & GUARANTEE BLOCKS UNDER BUNDLE OFFER ================= */}
      
      {/* 1. Subscription / Refills Reassurance Row */}
      <div className="flex items-center justify-center gap-3 sm:gap-4 text-xs text-stone-600 mt-4 pt-1">
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-stone-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <span className="text-[11px] sm:text-xs font-medium text-stone-600">Refills Ship Every 30 Days</span>
        </div>
        <span className="text-stone-300">|</span>
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-stone-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-[11px] sm:text-xs font-medium text-stone-600">Stop or Cancel Anytime</span>
        </div>
      </div>

      {/* 2. 90-Day Money Back Guarantee Box */}
      <div className="mt-3 p-3.5 sm:p-4 rounded-2xl bg-[#fcfaf7] border border-[#eee4db] flex items-center gap-3.5 shadow-xs">
        <div className="relative w-12 h-12 flex-shrink-0">
          <Image
            src="/metabolae_assets/img_53_Frame_2147242495.png"
            alt="90 Day Money Back Guarantee Seal"
            fill
            sizes="48px"
            className="object-contain"
          />
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-stone-900 text-xs sm:text-sm">
            90-Day Money Back Guarantee
          </h4>
          <p className="text-xs text-stone-600 leading-snug mt-0.5">
            Less than 1% of customers claim our 90-Days Money Back Guarantee.
          </p>
        </div>
      </div>

      {/* 3. WARNING: LOW STOCK NOTICE Box */}
      <div className="mt-3 p-3.5 sm:p-4 rounded-2xl border border-red-200 bg-[#fff5f5] flex items-start gap-3 shadow-xs">
        <div className="w-5 h-5 rounded-full bg-[#ef4444] text-white flex items-center justify-center flex-shrink-0 text-xs font-black mt-0.5 shadow-xs">
          !
        </div>
        <div className="flex-1">
          <h4 className="font-black text-[#e53e3e] text-xs tracking-wider uppercase mb-1">
            WARNING: LOW STOCK NOTICE
          </h4>
          <p className="text-xs text-stone-700 leading-relaxed">
            This product sold out 12 times last year. We encourage you to take advantage of the limited sale and buy now. Subscribing protects you against future stockouts. PS: Only available here, don&apos;t buy fakes on Amazon/eBay.
          </p>
        </div>
      </div>
    </div>
  );
};
