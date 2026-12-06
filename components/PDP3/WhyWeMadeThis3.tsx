import React from "react";

export const WhyWeMadeThis3: React.FC = () => {
  return (
    <section id="sb-why-we-made-this">
      <picture className="sb-wwm-bg">
        <source
          media="(max-width: 749px)"
          srcSet="/curvd_assets/pdp3/ZUaP3BY.jpg"
        />
        <img
          src="/curvd_assets/pdp3/ZUaP3BY.jpg"
          alt="Why We Crafted This Jacket"
          loading="lazy"
          className="object-cover object-center w-full h-full brightness-[0.75]"
        />
      </picture>
      <div className="sb-wwm-inner">
        <h2 className="sb-wwm-title">WHY WE CRAFTED THIS JACKET</h2>
        <p className="sb-wwm-quote">
          “Men have long had to choose between bulky winter coats that weigh you down and thin jackets that let the cold straight through. We engineered this ultralight hooded puffer to prove you can have heavy-duty warmth and wind protection in a sleek, weightless design.”
        </p>
      </div>
    </section>
  );
};
