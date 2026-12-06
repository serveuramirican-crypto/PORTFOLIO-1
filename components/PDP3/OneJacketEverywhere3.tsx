import React from "react";

const OCCASIONS = [
  "MORNING COMMUTE",
  "WEEKEND ROAD TRIPS",
  "CHILLY MORNINGS",
  "AIRPORT TRAVEL",
  "CASUAL FRIDAYS",
  "COFFEE RUNS",
  "EVENING WALKS",
];

export const OneJacketEverywhere3: React.FC = () => {
  return (
    <section id="sb-capri-onepair">
      <picture className="sbop-bg">
        <source
          media="(max-width: 749px)"
          srcSet="/curvd_assets/pdp3/XU52V4q.jpg"
        />
        <img
          src="/curvd_assets/pdp3/XU52V4q.jpg"
          alt="One Jacket Everywhere"
          loading="lazy"
          className="object-cover object-center w-full h-full brightness-[0.7]"
        />
      </picture>
      <p className="sbop-head">ONE JACKET. EVERYWHERE.</p>
      <div
        className="sbop-marquee"
        aria-label="Morning Commute, Weekend Road Trips, Chilly Mornings, Airport Travel, Casual Fridays, Coffee Runs, Evening Walks"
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
