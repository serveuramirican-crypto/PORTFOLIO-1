import React from "react";

const VerifiedIcon = () => (
  <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
    <circle cx="8" cy="8" r="7.25" fill="none" stroke="currentColor" strokeWidth="1" />
    <path d="M5 8.2l2 2 4-4.2" fill="none" stroke="currentColor" strokeWidth="1.1" />
  </svg>
);

export const LovedByWomen3: React.FC = () => {
  return (
    <section id="sb-loved-by-women" className="!bg-white">
      <div className="sb-lw-grid !max-w-[1240px]">
        {/* ================= LEFT COLUMN ================= */}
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
            Our ultralight outerwear was designed to offer the perfect fit while keeping you effortlessly warm, confident, and styled for every occasion.
          </p>

          {/* 4 Feature Badges: ALL 4 HAVE THE EXACT SAME SIZE AND SIT ON THE EXACT SAME HORIZONTAL LINE */}
          <ul className="sb-lw-feats !flex !items-center !justify-start !w-full !max-w-[520px] !m-0 !p-0">
            <li className="!p-0 !px-1.5 sm:!px-2 flex items-center justify-center flex-1 !border-l-0">
              <img
                src="/curvd_assets/pdp3/sb_feat_warmth.jpg"
                alt="Ultra Warmth"
                className="w-full max-w-[105px] sm:max-w-[120px] md:max-w-[130px] aspect-[800/850] object-contain !m-0 rounded-md transition-transform duration-200 hover:scale-105"
                style={{ width: "130px", height: "auto", maxWidth: "100%", objectFit: "contain" }}
              />
            </li>
            <li className="!p-0 !px-1.5 sm:!px-2 flex items-center justify-center flex-1 !border-[#EEE4DB]">
              <img
                src="/curvd_assets/pdp3/sb_feat_water.jpg"
                alt="Water Resistant"
                className="w-full max-w-[105px] sm:max-w-[120px] md:max-w-[130px] aspect-[800/850] object-contain !m-0 rounded-md transition-transform duration-200 hover:scale-105"
                style={{ width: "130px", height: "auto", maxWidth: "100%", objectFit: "contain" }}
              />
            </li>
            <li className="!p-0 !px-1.5 sm:!px-2 flex items-center justify-center flex-1 !border-[#EEE4DB]">
              <img
                src="/curvd_assets/pdp3/sb_feat_packable.jpg"
                alt="Packable Design"
                className="w-full max-w-[105px] sm:max-w-[120px] md:max-w-[130px] aspect-[800/850] object-contain !m-0 rounded-md transition-transform duration-200 hover:scale-105"
                style={{ width: "130px", height: "auto", maxWidth: "100%", objectFit: "contain" }}
              />
            </li>
            <li className="!p-0 !px-1.5 sm:!px-2 flex items-center justify-center flex-1 !border-[#EEE4DB]">
              <img
                src="/curvd_assets/pdp3/sb_feat_travel.jpg"
                alt="Travel Ready"
                className="w-full max-w-[105px] sm:max-w-[120px] md:max-w-[130px] aspect-[800/850] object-contain !m-0 rounded-md transition-transform duration-200 hover:scale-105"
                style={{ width: "130px", height: "auto", maxWidth: "100%", objectFit: "contain" }}
              />
            </li>
          </ul>
        </div>

        {/* ================= RIGHT COLUMN: Customer Photo Cards ================= */}
        <div className="sb-lw-cards">
          <article className="sb-lw-card">
            <img
              className="sb-lw-photo"
              src="/curvd_assets/pdp3/XU52V4q.jpg"
              alt="Sarah R."
              loading="lazy"
            />
            <div className="sb-lw-copy">
              <p className="sb-lw-quote">‘’At last, an outerwear piece that fits like a glove.’’</p>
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
              src="/curvd_assets/pdp3/hero_1.webp"
              alt="Jessica L."
              loading="lazy"
            />
            <div className="sb-lw-copy">
              <p className="sb-lw-quote">‘’Ideal for everyday commute and weekend trips.’’</p>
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
                <span>Architect</span>
              </p>
            </div>
          </article>
          <article className="sb-lw-card sb-lw-rev">
            <div className="sb-lw-copy">
              <p className="sb-lw-quote sb-lw-narrow">‘’Warmth without the heavy bulky feel.’’</p>
              <img
                className="sb-lw-rate"
                src="/images/s/files/1/0795/6109/7384/files/007.svg"
                alt="5 stars"
                width="64"
              />
              <p className="sb-lw-who">
                <VerifiedIcon />
                <span>Marc B.</span>
                <b>•</b>
                <span>Creative Director</span>
              </p>
            </div>
            <img
              className="sb-lw-photo sb-lw-photo-sm"
              src="/curvd_assets/pdp3/shape_3.webp"
              alt="Marc B."
              loading="lazy"
            />
          </article>
          <article className="sb-lw-card">
            <img
              className="sb-lw-photo"
              src="/curvd_assets/pdp3/hero_3.webp"
              alt="David K."
              loading="lazy"
            />
            <div className="sb-lw-copy">
              <p className="sb-lw-quote">‘’The craftsmanship and zipper feel super premium.’’</p>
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
