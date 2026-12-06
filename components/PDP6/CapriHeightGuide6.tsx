import React from "react";

export const CapriHeightGuide6: React.FC = () => {
  const features = [
    {
      icon: "/curvd_assets/pdp3/badge_1_norm.jpg",
      title: "PERFECT FIT",
      desc: "A tailored cut that fits naturally on all builds",
      alt: "Perfect Fit",
    },
    {
      icon: "/curvd_assets/pdp3/badge_2_norm.jpg",
      title: "CHILL-PROOF",
      desc: "Blocks the cold to keep you warm through the season",
      alt: "Chill-Proof",
    },
    {
      icon: "/curvd_assets/pdp3/badge_3_norm.jpg",
      title: "LIGHTWEIGHT",
      desc: "Maximum warmth and comfort without any of the heavy bulk",
      alt: "Lightweight",
    },
    {
      icon: "/curvd_assets/pdp3/badge_4_norm.jpg",
      title: "VERSATILE LAYER",
      desc: "Pairs easily with sweaters, tees, and everyday styles",
      alt: "Versatile Layer",
    },
  ];

  return (
    <section
      id="sb-capri-height"
      style={{ backgroundColor: "#ffffff" }}
      className="w-full !bg-white py-12 sm:py-16 lg:py-20 border-t border-b border-[#E3DFDC] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12 xl:gap-16">
          {/* ================= LEFT COLUMN: Model Image ================= */}
          <div className="w-full lg:w-[45%] xl:w-[43%] flex-shrink-0 flex justify-center">
            <div className="relative w-full max-w-[480px] lg:max-w-none aspect-[3/4] rounded-2xl overflow-hidden shadow-sm bg-stone-200">
              <img
                src="/curvd_assets/pdp4/hero_3.webp"
                alt="Looks Good at Every Height"
                className="w-full h-full object-cover object-top block"
                loading="lazy"
              />
            </div>
          </div>

          {/* ================= RIGHT COLUMN: Content & Features ================= */}
          <div className="w-full lg:w-[55%] xl:w-[57%] flex flex-col justify-center text-center lg:text-left">
            <p className="text-[14px] sm:text-[16px] lg:text-[18px] font-medium text-[#A89180] tracking-[0.08em] uppercase mb-2">
              UNIVERSALLY FLATTERING CAPRI LENGTH
            </p>
            <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] xl:text-[40px] font-bold text-[#4C423B] leading-[1.2] mb-3 sm:mb-4 tracking-[0.01em]">
              Looks Good at Every Height
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#252220] leading-[1.6] max-w-[660px] mx-auto lg:mx-0 mb-8 sm:mb-10">
              No matter if you&#39;re petite, tall, or somewhere between, the cut that skims the ankle delivers a neat, flattering line that seems made just for you — and needs no hemming.
            </p>

            {/* 4 Feature Columns: ALL 4 IMAGES HAVE THE EXACT SAME SIZE AND ARE ON THE EXACT SAME LINE */}
            <div className="grid grid-cols-4 gap-2 sm:gap-4 lg:gap-5 pt-2 items-start">
              {features.map((feat, idx) => (
                <div key={idx} className="flex flex-col items-center justify-start text-center">
                  <div className="w-full max-w-[105px] sm:max-w-[120px] lg:max-w-[130px] aspect-square mb-2.5 sm:mb-3 flex items-center justify-center">
                    <img
                      src={feat.icon}
                      alt={feat.alt}
                      width="130"
                      height="130"
                      className="w-full h-full object-contain transition-transform duration-200 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <h4 className="font-bold text-[12px] sm:text-[13px] lg:text-[14px] text-[#4C423B] uppercase tracking-wide mb-1 leading-tight">
                    {feat.title}
                  </h4>
                  <p className="text-[11px] sm:text-[12px] lg:text-[13px] text-[#68635D] leading-snug max-w-[145px]">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
