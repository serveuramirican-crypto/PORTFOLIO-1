import React from "react";

const VerifiedIcon = () => (
  <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
    <circle cx="8" cy="8" r="7.25" fill="none" stroke="currentColor" strokeWidth="1" />
    <path d="M5 8.2l2 2 4-4.2" fill="none" stroke="currentColor" strokeWidth="1.1" />
  </svg>
);

export const LovedByWomen8: React.FC = () => {
  return (
    <section id="sb-loved-by-women" className="!bg-white">
      <div className="sb-lw-grid !max-w-[1240px]">
        <div className="sb-lw-left !w-full !max-w-[540px]">
          <img
            className="sb-lw-stars"
            src="/images/s/files/1/0779/6903/1342/files/001.svg"
            alt="5 stars"
            width="103"
          />
          <p className="sb-lw-kicker">LOVED BY WOMEN OF</p>
          <h2 className="sb-lw-title">Every Shape &amp; Lifestyle</h2>
          <p className="sb-lw-text">
            Our printed kaftan dress was designed to offer the perfect fluid drape while keeping you effortlessly cool, confident, and styled for every occasion.
          </p>
          <div className="grid grid-cols-4 gap-2 sm:gap-3 !w-full !max-w-[530px] pt-4 items-start">
            {[
              {
                icon: "/curvd_assets/pdp8_feat_1_norm.jpg",
                title: "COUPE FLUIDE",
                desc: "Tombé vaporeux chic",
                alt: "Coupe Fluide",
              },
              {
                icon: "/curvd_assets/pdp8_feat_2_norm.jpg",
                title: "AJUSTEMENT LIBRE",
                desc: "Flatte toutes les tailles",
                alt: "Ajustement Libre",
              },
              {
                icon: "/curvd_assets/pdp8_feat_3_norm.jpg",
                title: "IDÉAL VOYAGE",
                desc: "Léger et infroissable",
                alt: "Idéal Voyage",
              },
              {
                icon: "/curvd_assets/pdp8_feat_4_norm.jpg",
                title: "LOOK VACANCES",
                desc: "De la plage au dîner",
                alt: "Look Vacances",
              },
            ].map((feat, idx) => (
              <div key={idx} className="flex flex-col items-center justify-start text-center">
                <div className="w-full max-w-[85px] sm:max-w-[100px] aspect-square mb-2 flex items-center justify-center">
                  <img
                    src={feat.icon}
                    alt={feat.alt}
                    width="100"
                    height="100"
                    className="w-full h-full object-contain rounded-md transition-transform duration-200 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <h4 className="font-bold text-[11px] sm:text-[12px] text-[#4C423B] uppercase tracking-wide mb-0.5 leading-tight">
                  {feat.title}
                </h4>
                <p className="text-[10px] sm:text-[11px] text-[#68635D] leading-snug">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="sb-lw-cards">
          <article className="sb-lw-card">
            <img
              className="sb-lw-photo"
              src="https://i.imgur.com/M92xje5.jpeg"
              alt="Sarah R."
              loading="lazy"
            />
            <div className="sb-lw-copy">
              <p className="sb-lw-quote">‘’At last, a kaftan dress that drapes like a dream without feeling boxy.’’</p>
              <img
                className="sb-lw-rate"
                src="/images/s/files/1/0795/6109/7384/files/007.svg"
                alt="5 stars"
                width="64"
              />
              <p className="sb-lw-who">
                <VerifiedIcon />
                <span>Sarah R.</span>
                <b>•</b>
                <span>5’2’’</span>
              </p>
            </div>
          </article>
          <article className="sb-lw-card">
            <img
              className="sb-lw-photo"
              src="https://i.imgur.com/LjIYYgU.jpeg"
              alt="Jessica L."
              loading="lazy"
            />
            <div className="sb-lw-copy">
              <p className="sb-lw-quote">‘’Ideal for sunny holidays, weekend brunches, and lounging in style.’’</p>
              <img
                className="sb-lw-rate"
                src="/images/s/files/1/0795/6109/7384/files/007.svg"
                alt="5 stars"
                width="64"
              />
              <p className="sb-lw-who">
                <VerifiedIcon />
                <span>Jessica L.</span>
                <b>•</b>
                <span>Verified Buyer</span>
              </p>
            </div>
          </article>
          <article className="sb-lw-card sb-lw-rev">
            <div className="sb-lw-copy">
              <p className="sb-lw-quote sb-lw-narrow">‘’Vibrant colors and a lightweight, breezy feel.’’</p>
              <img
                className="sb-lw-rate"
                src="/images/s/files/1/0795/6109/7384/files/007.svg"
                alt="5 stars"
                width="64"
              />
              <p className="sb-lw-who">
                <VerifiedIcon />
                <span>Marcella B.</span>
                <b>•</b>
                <span>Verified Buyer</span>
              </p>
            </div>
            <img
              className="sb-lw-photo sb-lw-photo-sm"
              src="https://i.imgur.com/P1ZYf19.jpeg"
              alt="Marc B."
              loading="lazy"
            />
          </article>
          <article className="sb-lw-card">
            <img
              className="sb-lw-photo"
              src="https://i.imgur.com/ax2jjeY.jpeg"
              alt="David K."
              loading="lazy"
            />
            <div className="sb-lw-copy">
              <p className="sb-lw-quote">‘’The fabric craftsmanship and neckline detail feel super premium.’’</p>
              <img
                className="sb-lw-rate"
                src="/images/s/files/1/0795/6109/7384/files/007.svg"
                alt="5 stars"
                width="64"
              />
              <p className="sb-lw-who">
                <VerifiedIcon />
                <span>David K.</span>
                <b>•</b>
                <span>Consultant</span>
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
