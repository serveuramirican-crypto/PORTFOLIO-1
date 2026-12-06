"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";

export const StickyMobileAtc: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [adding, setAdding] = useState(false);
  const [pdpType, setPdpType] = useState<"pdp1" | "pdp2" | "pdp3" | "pdp4" | "pdp6" | "pdp7" | "pdp8">("pdp1");
  const { addItem } = useCart();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const path = window.location.pathname;
      const port = window.location.port;
      const search = window.location.search;

      if (path.includes("pdp-8") || port === "6008" || search.includes("pdp=8")) {
        setPdpType("pdp8");
      } else if (path.includes("pdp-7") || port === "6007" || search.includes("pdp=7")) {
        setPdpType("pdp7");
      } else if (path.includes("pdp-6") || port === "6006" || search.includes("pdp=6")) {
        setPdpType("pdp6");
      } else if (path.includes("pdp-4") || port === "9000" || search.includes("pdp=4")) {
        setPdpType("pdp4");
      } else if (
        path.includes("pdp-3") ||
        path.includes("pdp-9") ||
        path.includes("pdp-10") ||
        port === "6000" ||
        port === "6001" ||
        search.includes("pdp=3")
      ) {
        setPdpType("pdp3");
      } else if (path.includes("pdp-2") || port === "5000" || search.includes("pdp=2")) {
        setPdpType("pdp2");
      } else {
        setPdpType("pdp1");
      }
    }

    const handleScroll = () => {
      // Show when scrolled down past 650px on mobile
      if (window.scrollY > 650) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  const productData = {
    pdp8: {
      id: "polo-club-pdp8",
      title: "Polo Club Puffer Jacket",
      variantTitle: "Blush Pink",
      price: 425,
      priceLabel: "425.00 dh",
      originalPriceLabel: "500.00 dh",
      discount: "15% OFF",
      image: "https://cdn.gorillareign.site/storage/v1/object/public/products/product-images/d52e69f0-c938-40a0-8667-944c4c5d6f69/1792706933503-26wspr_d1521_pnk_v1_658d66d4-2215-4a35-a-f93c0a.jpg",
      btnText: "Commander",
      btnBg: "bg-[#78350f] hover:bg-[#602a0c]",
    },
    pdp7: {
      id: "polo-club-pdp7",
      title: "Polo Club Puffer Jacket",
      variantTitle: "Classic Print",
      price: 425,
      priceLabel: "425.00 dh",
      originalPriceLabel: "500.00 dh",
      discount: "15% OFF",
      image: "/curvd_assets/pdp2/hero_4.jpg",
      btnText: "Commander",
      btnBg: "bg-[#78350f] hover:bg-[#602a0c]",
    },
    pdp6: {
      id: "polo-club-stone-taupe-pdp6",
      title: "Polo Club Puffer Jacket",
      variantTitle: "Stone Taupe",
      price: 425,
      priceLabel: "425.00 dh",
      originalPriceLabel: "500.00 dh",
      discount: "15% OFF",
      image: "/curvd_assets/pdp4/hero_1.webp",
      btnText: "Commander",
      btnBg: "bg-[#78350f] hover:bg-[#602a0c]",
    },
    pdp3: {
      id: "polo-club-dark-chocolate",
      title: "Polo Club Puffer Jacket",
      variantTitle: "Dark Chocolate",
      price: 425,
      priceLabel: "425.00 dh",
      originalPriceLabel: "500.00 dh",
      discount: "15% OFF",
      image: "/curvd_assets/pdp3/hero_5.webp",
      btnText: "Commander",
      btnBg: "bg-[#78350f] hover:bg-[#602a0c]",
    },
    pdp4: {
      id: "polo-club-stone-taupe",
      title: "Polo Club Puffer Jacket",
      variantTitle: "Stone Taupe",
      price: 350,
      priceLabel: "350.00 MAD",
      originalPriceLabel: "700.00 MAD",
      discount: "SAVE 50%",
      image: "/curvd_assets/pdp4/hero_1.webp",
      btnText: "Add to Cart",
      btnBg: "bg-black hover:bg-neutral-800",
    },
    pdp2: {
      id: "dd-pyjama-set",
      title: "Desmond & Dempsey Pyjama",
      variantTitle: "Classic Set",
      price: 120,
      priceLabel: "$120.00",
      originalPriceLabel: "$180.00",
      discount: "SAVE 33%",
      image: "https://desmondanddempsey.com/cdn/shop/files/240507_D_D_SS24_SHOT_17_024.jpg?v=1726243973&width=2000",
      btnText: "Add to Cart",
      btnBg: "bg-black hover:bg-neutral-800",
    },
    pdp1: {
      id: "curvd-capri",
      title: "Everyday Stretch Capri",
      variantTitle: "High Rise",
      price: 49.99,
      priceLabel: "$49.99",
      originalPriceLabel: "$99.99",
      discount: "SAVE 50%",
      image: "/assets/images/Desmond-and-Dempsey-Long-Pyjama-Set-The-Jag-Print-Cream-Cutout.jpg",
      btnText: "Add to Cart",
      btnBg: "bg-black hover:bg-neutral-800",
    },
  }[pdpType];

  const handleQuickAdd = () => {
    setAdding(true);
    setTimeout(() => {
      addItem({
        id: `${productData.id}-${Date.now()}`,
        title: productData.title,
        variantTitle: productData.variantTitle,
        price: productData.price,
        originalPrice: productData.price * 1.5,
        quantity: 1,
        image: productData.image,
      });
      setAdding(false);
    }, 300);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 px-4 py-2.5 shadow-lg md:hidden animate-in slide-in-from-bottom duration-200">
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative w-11 h-11 rounded-md overflow-hidden bg-stone-100 flex-shrink-0 border border-stone-200">
            <Image
              src={productData.image}
              alt={productData.title}
              fill
              className="object-contain p-0.5"
            />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-stone-900 truncate">{productData.title}</p>
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm font-extrabold text-[#78350f]">{productData.priceLabel}</span>
              <span className="text-[10px] text-stone-400 line-through">{productData.originalPriceLabel}</span>
              <span className="text-[9px] font-bold px-1.5 py-0.5 bg-[#fbf5f0] text-[#78350f] rounded border border-[#e8d5c8]">
                {productData.discount}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={handleQuickAdd}
          disabled={adding}
          className={`flex-shrink-0 px-4 py-2.5 ${productData.btnBg} text-white text-xs font-bold uppercase rounded-lg shadow-xs flex items-center gap-1.5 transition active:scale-95`}
        >
          {adding ? (
            <span className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{productData.btnText}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
