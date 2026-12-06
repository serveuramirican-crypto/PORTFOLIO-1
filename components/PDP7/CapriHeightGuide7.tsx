import React from "react";

export const CapriHeightGuide7: React.FC = () => {
  const features = [
    {
      icon: "/curvd_assets/pdp7/badge_1.jpeg",
      title: "COUPE FLUIDE",
      desc: "Tombe impeccablement sans serrer ni marquer",
      alt: "Coupe Fluide",
    },
    {
      icon: "/curvd_assets/pdp7/badge_2.jpeg",
      title: "TISSU RESPIRANT",
      desc: "Coton peigné doux qui laisse respirer la peau",
      alt: "Tissu Respirant",
    },
    {
      icon: "/curvd_assets/pdp7/badge_3.jpeg",
      title: "DOUCEUR SOYEUSE",
      desc: "Une sensation de caresse ultra-douce et légère",
      alt: "Douceur Soyeuse",
    },
    {
      icon: "/curvd_assets/pdp7/badge_4.jpeg",
      title: "AJUSTEMENT PARFAIT",
      desc: "Taille élastiquée souple adaptée à chaque morphologie",
      alt: "Ajustement Parfait",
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
                src="/curvd_assets/pdp2/hero_1.jpg"
                alt="Looks Good at Every Height"
                className="w-full h-full object-cover object-top block"
                loading="lazy"
              />
            </div>
          </div>

          {/* ================= RIGHT COLUMN: Content & Features ================= */}
          <div className="w-full lg:w-[55%] xl:w-[57%] flex flex-col justify-center text-center lg:text-left">
            <p className="text-[14px] sm:text-[16px] lg:text-[18px] font-medium text-[#A89180] tracking-[0.08em] uppercase mb-2">
              COUPE ÉLÉGANTE ET UNIVERSELLE
            </p>
            <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] xl:text-[40px] font-bold text-[#4C423B] leading-[1.2] mb-3 sm:mb-4 tracking-[0.01em]">
              Une Coupe Parfaite pour Toutes les Tailles
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#252220] leading-[1.6] max-w-[660px] mx-auto lg:mx-0 mb-8 sm:mb-10">
              Petite, grande ou entre les deux, la coupe fluide et la longueur cheville impeccable tombent à merveille sans besoin d&#39;ourlet ni de retouche pour un bien-être immédiat.
            </p>

            {/* 4 Feature Columns: strictly equal size and all on the same line */}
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
