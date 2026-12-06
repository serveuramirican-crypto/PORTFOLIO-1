import React from "react";

const COMFORT_CARDS = [
  {
    photo: "/curvd_assets/pdp3/kPVw3i5.jpg",
    alt: "Thermal micro-ripstop shell",
    shade: "/images/s/files/1/0749/6102/7139/files/002_8c0a0754-74a4-4907-83bf-7365fabeab9c.png",
    title: "Ultralight Thermal Core",
    desc: "Provides maximum warmth retention while feeling virtually weightless on your shoulders.",
  },
  {
    photo: "/curvd_assets/pdp3/VT42ixc.jpg",
    alt: "Wind and water resistant finish",
    shade: "/images/s/files/1/0786/3956/2806/files/004_9eae002b-f5b4-4457-bd56-c98546e84c53.png",
    title: "Weather-Shield Finish",
    desc: "Specially treated exterior repels water, prevents cold gusts, and keeps you dry in drizzly weather.",
  },
  {
    photo: "/curvd_assets/pdp3/nsWp263.jpg",
    alt: "Fitted hood and chin guard",
    shade: "/images/s/files/1/0749/6102/7139/files/002_8c0a0754-74a4-4907-83bf-7365fabeab9c.png",
    title: "Protective Hood & Collar",
    desc: "High collar with protective zipper garage prevents chafing while shielding your neck from chills.",
  },
  {
    photo: "/curvd_assets/pdp3/ZUaP3BY.jpg",
    alt: "Secure zip pockets",
    shade: "/images/s/files/1/0749/6102/7139/files/002_8c0a0754-74a4-4907-83bf-7365fabeab9c.png",
    title: "Secure Zippered Pockets",
    desc: "Deep zippered exterior and interior pockets securely store your phone, keys, and wallet.",
  },
];

export const SoComfortable3: React.FC = () => {
  return (
    <section id="sb-capri-comfort">
      <div className="sbcc-wrap">
        <p className="sbcc-kicker">SO LIGHTWEIGHT &amp; WARM</p>
        <h2 className="sbcc-title">The Jacket You Won’t Want To Take Off.</h2>
        <div className="sbcc-grid">
          {COMFORT_CARDS.map((card, idx) => (
            <article key={idx} className="sbcc-card">
              <img
                className="sbcc-photo"
                src={card.photo}
                alt={card.alt}
                loading="lazy"
                width="562"
                height="784"
              />
              <img
                className="sbcc-shade"
                src={card.shade}
                alt=""
                loading="lazy"
                width="562"
                height="322"
              />
              <div className="sbcc-copy">
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
