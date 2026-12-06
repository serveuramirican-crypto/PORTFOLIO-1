import React from "react";

const COMFORT_CARDS = [
  {
    photo: "https://i.imgur.com/8K5OOja.jpeg",
    alt: "Tissu aérien respirant",
    shade: "/images/s/files/1/0749/6102/7139/files/002_8c0a0754-74a4-4907-83bf-7365fabeab9c.png",
    title: "Tissage Aérien Ultra-Léger",
    desc: "Confectionné dans un tissu fluide et léger qui caresse la peau sans jamais coller ni peser.",
  },
  {
    photo: "https://i.imgur.com/BDHnwrE.jpeg",
    alt: "Imprimé floral méditerranéen",
    shade: "/images/s/files/1/0786/3956/2806/files/004_9eae002b-f5b4-4457-bd56-c98546e84c53.png",
    title: "Imprimé Floral Éclatant",
    desc: "Des motifs ornementaux éclatants aux couleurs chaleureuses qui illuminent chaque tenue.",
  },
  {
    photo: "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/Y52902s3.jpg?im=Resize,width=480",
    alt: "Encolure en V crantée raffinée",
    shade: "/images/s/files/1/0749/6102/7139/files/002_8c0a0754-74a4-4907-83bf-7365fabeab9c.png",
    title: "Encolure Délicatement Échancrée",
    desc: "Un col cranté féminin avec liseré travaillé qui met élégamment le port de tête en valeur.",
  },
  {
    photo: "https://cdn.gorillareign.site/storage/v1/object/public/products/product-images/d52e69f0-c938-40a0-8667-944c4c5d6f69/1792706932892-26wspr_d1521_pnk_m04_f9a8fd94-69fd-4729--0a8e1d.jpg",
    alt: "Finitions soignées et coutures durables",
    shade: "/images/s/files/1/0749/6102/7139/files/002_8c0a0754-74a4-4907-83bf-7365fabeab9c.png",
    title: "Finitions & Liserés Haute Couture",
    desc: "Bordures soignées aux poignets et à l'ourlet qui conservent leur maintien et leurs couleurs.",
  },
];

export const SoComfortable8: React.FC = () => {
  return (
    <section id="sb-capri-comfort">
      <div className="sbcc-wrap">
        <p className="sbcc-kicker">CONFORT &amp; ÉLÉGANCE BOHÈME</p>
        <h2 className="sbcc-title">Une Sensation de Douceur et de Liberté Incomparable</h2>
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

