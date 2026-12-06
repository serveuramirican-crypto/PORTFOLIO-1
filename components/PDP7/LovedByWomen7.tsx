import React from "react";

const VerifiedIcon = () => (
  <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
    <circle cx="8" cy="8" r="7.25" fill="none" stroke="currentColor" strokeWidth="1" />
    <path d="M5 8.2l2 2 4-4.2" fill="none" stroke="currentColor" strokeWidth="1.1" />
  </svg>
);

export const LovedByWomen7: React.FC = () => {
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
          <p className="sb-lw-kicker">ADORÉ PAR LES FEMMES</p>
          <h2 className="sb-lw-title">Pour Toutes les Silhouettes &amp; Moments de Détente</h2>
          <p className="sb-lw-text">
            Notre ensemble pyjama floral a été spécialement pensé pour vous offrir un bien-être inégalé, un sommeil paisible et une élégance intemporelle à la maison.
          </p>
          <ul className="sb-lw-feats !flex !items-center !justify-start !w-full !max-w-[520px] !m-0 !p-0">
            <li className="!p-0 !px-1.5 sm:!px-2 flex items-center justify-center flex-1 !border-l-0">
              <img
                src="/curvd_assets/pdp7_feat_1_norm.jpg"
                alt="Feature 1"
                className="w-full max-w-[105px] sm:max-w-[120px] md:max-w-[130px] aspect-square object-contain !m-0 rounded-md transition-transform duration-200 hover:scale-105"
                style={{ width: "130px", height: "auto", maxWidth: "100%", objectFit: "contain" }}
              />
            </li>
            <li className="!p-0 !px-1.5 sm:!px-2 flex items-center justify-center flex-1 !border-[#EEE4DB]">
              <img
                src="/curvd_assets/pdp7_feat_2_norm.jpg"
                alt="Feature 2"
                className="w-full max-w-[105px] sm:max-w-[120px] md:max-w-[130px] aspect-square object-contain !m-0 rounded-md transition-transform duration-200 hover:scale-105"
                style={{ width: "130px", height: "auto", maxWidth: "100%", objectFit: "contain" }}
              />
            </li>
            <li className="!p-0 !px-1.5 sm:!px-2 flex items-center justify-center flex-1 !border-[#EEE4DB]">
              <img
                src="/curvd_assets/pdp7_feat_3_norm.jpg"
                alt="Feature 3"
                className="w-full max-w-[105px] sm:max-w-[120px] md:max-w-[130px] aspect-square object-contain !m-0 rounded-md transition-transform duration-200 hover:scale-105"
                style={{ width: "130px", height: "auto", maxWidth: "100%", objectFit: "contain" }}
              />
            </li>
            <li className="!p-0 !px-1.5 sm:!px-2 flex items-center justify-center flex-1 !border-[#EEE4DB]">
              <img
                src="/curvd_assets/pdp7_feat_4_norm.jpg"
                alt="Feature 4"
                className="w-full max-w-[105px] sm:max-w-[120px] md:max-w-[130px] aspect-square object-contain !m-0 rounded-md transition-transform duration-200 hover:scale-105"
                style={{ width: "130px", height: "auto", maxWidth: "100%", objectFit: "contain" }}
              />
            </li>
          </ul>
        </div>
        <div className="sb-lw-cards">
          <article className="sb-lw-card">
            <img
              className="sb-lw-photo"
              src="/curvd_assets/pdp2/cYZLNDj.jpg"
              alt="Sarah R."
              loading="lazy"
            />
            <div className="sb-lw-copy">
              <p className="sb-lw-quote">‘’Enfin un ensemble pyjama qui allie vrai chic et douceur absolue.’’</p>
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
                <span>Cliente Vérifiée</span>
              </p>
            </div>
          </article>
          <article className="sb-lw-card">
            <img
              className="sb-lw-photo"
              src="/curvd_assets/pdp2/flY5KEn.jpg"
              alt="Jessica L."
              loading="lazy"
            />
            <div className="sb-lw-copy">
              <p className="sb-lw-quote">‘’Idéal pour mes soirées lecture et les dimanches matins cocooning.’’</p>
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
                <span>Casablanca</span>
              </p>
            </div>
          </article>
          <article className="sb-lw-card sb-lw-rev">
            <div className="sb-lw-copy">
              <p className="sb-lw-quote sb-lw-narrow">‘’Un tissu ultra-doux et respirant, parfait pour dormir au frais.’’</p>
              <img
                className="sb-lw-rate"
                src="/images/s/files/1/0795/6109/7384/files/007.svg"
                alt="5 stars"
                width="64"
              />
              <p className="sb-lw-who">
                <VerifiedIcon />
                <span>Marie B.</span>
                <b>•</b>
                <span>Rabat</span>
              </p>
            </div>
            <img
              className="sb-lw-photo sb-lw-photo-sm"
              src="/curvd_assets/pdp2/kD8xFri.jpg"
              alt="Marie B."
              loading="lazy"
            />
          </article>
          <article className="sb-lw-card">
            <img
              className="sb-lw-photo"
              src="/curvd_assets/pdp2/hero_3.jpg"
              alt="Amira K."
              loading="lazy"
            />
            <div className="sb-lw-copy">
              <p className="sb-lw-quote">‘’Les finitions, les boutons et le passepoil sont superbes. Un vrai coup de cœur.’’</p>
              <img
                className="sb-lw-rate"
                src="/images/s/files/1/0795/6109/7384/files/007.svg"
                alt="5 stars"
                width="64"
              />
              <p className="sb-lw-who">
                <VerifiedIcon />
                <span>Amira K.</span>
                <b>•</b>
                <span>Marrakech</span>
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
