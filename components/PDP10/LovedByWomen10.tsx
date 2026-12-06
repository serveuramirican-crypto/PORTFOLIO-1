import React from "react";

const VerifiedIcon = () => (
  <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
    <circle cx="8" cy="8" r="7.25" fill="none" stroke="currentColor" strokeWidth="1" />
    <path d="M5 8.2l2 2 4-4.2" fill="none" stroke="currentColor" strokeWidth="1.1" />
  </svg>
);

export const LovedByWomen10: React.FC = () => {
  return (
    <section id="sb-loved-by-women">
      <div className="sb-lw-grid">
        <div className="sb-lw-left">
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
          <ul className="sb-lw-feats">
            <li>
              <img
                src="/images/s/files/1/0917/4633/6802/files/002_63975983-5e93-48bb-bc05-c16051dab76a.svg"
                alt=""
                style={{ width: "23px" }}
              />
              <span>PETITE<br />FRIENDLY</span>
            </li>
            <li>
              <img
                src="/images/s/files/1/1013/6675/9699/files/003.svg"
                alt=""
                style={{ width: "36px" }}
              />
              <span>FLATTERS<br />EVERY SHAPE</span>
            </li>
            <li>
              <img
                src="/images/s/files/1/0845/5893/8309/files/004.svg"
                alt=""
                style={{ width: "42px" }}
              />
              <span>OFFICE<br />APPROVED</span>
            </li>
            <li>
              <img
                src="/images/s/files/1/0862/1595/0561/files/005.svg"
                alt=""
                style={{ width: "31px" }}
              />
              <span>TRAVEL-<br />FRIENDLY</span>
            </li>
          </ul>
        </div>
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
              src="/curvd_assets/pdp3/shape_4.webp"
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

