import React from "react";

const OCCASIONS = [
  "SUMMER VACATIONS",
  "Beach Resort Days",
  "Terrace Dinners",
  "Weekend Getaways",
  "Casual Chic Outings",
  "Poolside Lounging",
  "Coffee & Brunch",
];

export const OneDressEverywhere8: React.FC = () => {
  return (
    <section id="sb-capri-onepair">
      <picture className="sbop-bg">
        <source
          media="(max-width: 749px)"
          srcSet="/assets/images/260819_D_D_SHOT_126_7669.webp"
        />
        <img
          src="/assets/images/260819_D_D_SHOT_126_7669.webp"
          alt="One Dress Everywhere"
          loading="lazy"
        />
      </picture>
      <p className="sbop-head">ONE DRESS. EVERYWHERE.</p>
      <div
        className="sbop-marquee"
        aria-label="Summer Vacations, Beach Resort Days, Terrace Dinners, Weekend Getaways, Casual Chic Outings, Poolside Lounging, Coffee & Brunch"
      >
        <div className="sbop-track">
          {[0, 1, 2, 3].map((groupIndex) => (
            <ul
              key={groupIndex}
              className="sbop-group"
              aria-hidden={groupIndex > 0 ? "true" : undefined}
            >
              {OCCASIONS.map((occ, idx) => (
                <li key={idx}>{occ}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};
