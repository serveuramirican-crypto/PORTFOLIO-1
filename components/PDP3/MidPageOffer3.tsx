import React from "react";

export const MidPageOffer3: React.FC = () => {
  return (
    <section id="sb-capri-offer">
      <img
        className="sbof-bg"
        src="/curvd_assets/pdp3/hero_1.webp"
        alt="Special offer background"
        loading="lazy"
        style={{ objectFit: "cover", objectPosition: "center 20%", filter: "brightness(0.65)" }}
      />
      <div
        className="sbof-marquee"
        aria-label="New customer offer: up to 60% off, ends today"
      >
        <div className="sbof-track">
          {[0, 1, 2, 3].map((groupIndex) => (
            <ul
              key={groupIndex}
              className="sbof-group"
              aria-hidden={groupIndex > 0 ? "true" : undefined}
            >
              {[0, 1, 2, 3].map((itemIndex) => (
                <li key={itemIndex}>
                  <span className="sbof-t">WINTER LAUNCH DEAL</span>
                  <span className="sbof-badge">save up to 50%</span>
                  <span className="sbof-t">TODAY ONLY</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};
