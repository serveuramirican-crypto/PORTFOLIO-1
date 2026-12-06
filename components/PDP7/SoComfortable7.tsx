import React from "react";

const COMFORT_CARDS = [
  {
    photo: "/curvd_assets/pdp2/EUchV7A.jpg",
    alt: "Coton naturel doux et respirant",
    shade: "/images/s/files/1/0749/6102/7139/files/002_8c0a0754-74a4-4907-83bf-7365fabeab9c.png",
    title: "Coton Naturel Respirant",
    desc: "Assure une circulation d'air optimale pour éviter la surchauffe et garantir un sommeil profond et réparateur.",
  },
  {
    photo: "/curvd_assets/pdp2/nihKxOE.jpg",
    alt: "Finitions soignées anti-frottements",
    shade: "/images/s/files/1/0786/3956/2806/files/004_9eae002b-f5b4-4457-bd56-c98546e84c53.png",
    title: "Finitions Soignées & Anti-Frottements",
    desc: "Coutures ultra-douces et col chemise souple qui préservent votre peau de toute irritation.",
  },
  {
    photo: "/curvd_assets/pdp2/bCAFICI.jpg",
    alt: "Ceinture souple anti-marques",
    shade: "/images/s/files/1/0749/6102/7139/files/002_8c0a0754-74a4-4907-83bf-7365fabeab9c.png",
    title: "Ceinture Souple Anti-Marques",
    desc: "Élastique souple et délicat qui maintient parfaitement sans comprimer la taille, même allongée.",
  },
  {
    photo: "/curvd_assets/pdp2/cYZLNDj.jpg",
    alt: "Coupe fluide et élégante",
    shade: "/images/s/files/1/0749/6102/7139/files/002_8c0a0754-74a4-4907-83bf-7365fabeab9c.png",
    title: "Coupe Fluide & Drapée",
    desc: "Un tombé fluide et léger qui sublime l'allure tout en offrant une liberté totale de mouvement.",
  },
];

export const SoComfortable7: React.FC = () => {
  return (
    <section id="sb-capri-comfort">
      <div className="sbcc-wrap">
        <p className="sbcc-kicker">UN CONFORT ABSOLU</p>
        <h2 className="sbcc-title">Le Pyjama Dont Vous Ne Voudrez Plus Vous Séparer.</h2>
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
