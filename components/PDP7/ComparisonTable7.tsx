import React from "react";

const CheckIconCurvd = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M8.86 17.03a8.17 8.17 0 1 0 0-16.35 8.17 8.17 0 0 0 0 16.35Z"
      fill="#FBFAF6"
    />
    <path
      d="M5.18 8.86l2.45 2.45 4.9-4.9M17.03 8.86a8.17 8.17 0 1 1-16.35 0 8.17 8.17 0 0 1 16.35 0Z"
      stroke="#AF9985"
      strokeWidth="1.37"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CrossIconOrdinary = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M8.86 17.03a8.17 8.17 0 1 0 0-16.35 8.17 8.17 0 0 0 0 16.35Z"
      fill="white"
    />
    <path
      d="M11.31 6.41l-4.9 4.9M6.41 6.41l4.9 4.9M17.03 8.86a8.17 8.17 0 1 1-16.35 0 8.17 8.17 0 0 1 16.35 0Z"
      stroke="#676363"
      strokeWidth="1.37"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ComparisonTable7: React.FC = () => {
  return (
    <section id="sb-cv-why-switch" className="py-12 sm:py-16">
      <div className="sbws-wrap !flex !flex-col !items-center !justify-center max-w-[850px] mx-auto px-4">
        <div className="sbws-left !w-full !flex-initial flex flex-col items-center text-center">
          <p className="sbws-eyebrow text-center">DÉCOUVREZ LA DIFFÉRENCE</p>
          <h2 className="sbws-h2 text-center after:mx-auto">Pourquoi Nos Clientes Font le Choix de Notre Pyjama</h2>
          <p className="sbws-intro text-center max-w-[580px] mx-auto">
            L&apos;ensemble de nuit et de détente incontournable pour un sommeil profond, une douceur absolue et une allure soignée chez soi.
          </p>
          <div className="sbws-table mx-auto text-left">
            <div className="sbws-head">
              <p className="sbws-h1c" aria-hidden="true">
                &nbsp;
              </p>
              <div className="sbws-h2c">
                <span className="font-extrabold text-lg sm:text-xl text-[#121212] tracking-tight">
                  NOTRE PYJAMA
                </span>
                <p className="sbws-cap" aria-hidden="true">
                  &nbsp;
                </p>
              </div>
              <p className="sbws-most">AUTRES PYJAMAS</p>
            </div>

            {/* Row 1: Confort */}
            <div className="sbws-r sbws-first">
              <div className="sbws-c1" style={{ padding: "22px 12px 18px" }}>
                <img
                  src="/images/s/files/1/0845/5893/8309/files/002.svg"
                  alt=""
                  loading="lazy"
                  style={{ width: "30px" }}
                />
                <p className="sbws-lab">Confort</p>
              </div>
              <div className="sbws-c2" style={{ padding: "32px 12px 29px" }}>
                <CheckIconCurvd />
                <p className="sbws-mid">Douceur soie &amp; bien-être</p>
              </div>
              <div className="sbws-c3" style={{ padding: "22px 10px 18px" }}>
                <CrossIconOrdinary />
                <p className="sbws-rt">
                  Tissu synthétique<br />rêche et chaud
                </p>
              </div>
            </div>

            {/* Row 2: Mouvement */}
            <div className="sbws-r">
              <div className="sbws-c1" style={{ padding: "22px 12px 18px" }}>
                <img
                  src="/images/s/files/1/1005/9058/4127/files/003_5f38df05-1308-4e04-83af-fc917248ef6b.svg"
                  alt=""
                  loading="lazy"
                  style={{ width: "24px" }}
                />
                <p className="sbws-lab">Aisance</p>
              </div>
              <div className="sbws-c2" style={{ padding: "16px 12px 26px" }}>
                <CheckIconCurvd />
                <p className="sbws-mid">Coupe fluide naturelle</p>
              </div>
              <div className="sbws-c3" style={{ padding: "12px 10px 10px" }}>
                <CrossIconOrdinary />
                <p className="sbws-rt">
                  Coupe rigide qui<br />gêne la nuit
                </p>
              </div>
            </div>

            {/* Row 3: Ceinture */}
            <div className="sbws-r">
              <div className="sbws-c1" style={{ padding: "22px 12px 18px" }}>
                <img
                  src="/images/s/files/1/1099/7281/6158/files/004.svg"
                  alt=""
                  loading="lazy"
                  style={{ width: "30px" }}
                />
                <p className="sbws-lab">Ceinture</p>
              </div>
              <div className="sbws-c2" style={{ padding: "24px 12px 30px" }}>
                <CheckIconCurvd />
                <p className="sbws-mid">Élastique souple anti-marques</p>
              </div>
              <div className="sbws-c3" style={{ padding: "12px 10px 10px" }}>
                <CrossIconOrdinary />
                <p className="sbws-rt">
                  Comprime le ventre<br />et laisse des traces
                </p>
              </div>
            </div>

            {/* Row 4: Entretien */}
            <div className="sbws-r">
              <div className="sbws-c1" style={{ padding: "22px 12px 18px" }}>
                <img
                  src="/images/s/files/1/1025/9447/8378/files/005_0ae5355e-3692-425b-a8c1-7e8f55cf651c.svg"
                  alt=""
                  loading="lazy"
                  style={{ width: "28px" }}
                />
                <p className="sbws-lab">Entretien</p>
              </div>
              <div className="sbws-c2" style={{ padding: "16px 12px 27px" }}>
                <CheckIconCurvd />
                <p className="sbws-mid">Lavable en machine à 30°C</p>
              </div>
              <div className="sbws-c3" style={{ padding: "12px 10px 10px" }}>
                <CrossIconOrdinary />
                <p className="sbws-rt">
                  Bouloche &amp;<br />rétrécit au lavage
                </p>
              </div>
            </div>

            {/* Row 5: Élégance */}
            <div className="sbws-r">
              <div className="sbws-c1" style={{ padding: "22px 12px 18px" }}>
                <img
                  src="/images/s/files/1/0841/8512/0994/files/006_98ab3c45-5aba-48bb-abcf-915a546aaf3a.svg"
                  alt=""
                  loading="lazy"
                  style={{ width: "26px" }}
                />
                <p className="sbws-lab">Élégance</p>
              </div>
              <div className="sbws-c2" style={{ padding: "16px 12px 27px" }}>
                <CheckIconCurvd />
                <p className="sbws-mid">Imprimé floral raffiné</p>
              </div>
              <div className="sbws-c3" style={{ padding: "12px 10px 10px" }}>
                <CrossIconOrdinary />
                <p className="sbws-rt">
                  Aspect terne et<br />déformé
                </p>
              </div>
            </div>

            {/* Row 6: Respirabilité */}
            <div className="sbws-r">
              <div className="sbws-c1" style={{ padding: "22px 12px 18px" }}>
                <img
                  src="/images/s/files/1/0775/8456/4359/files/007.svg"
                  alt=""
                  loading="lazy"
                  style={{ width: "26px" }}
                />
                <p className="sbws-lab">Respirabilité</p>
              </div>
              <div className="sbws-c2" style={{ padding: "16px 12px 27px" }}>
                <CheckIconCurvd />
                <p className="sbws-mid">Frais, léger &amp; aéré</p>
              </div>
              <div className="sbws-c3" style={{ padding: "12px 10px 10px" }}>
                <CrossIconOrdinary />
                <p className="sbws-rt">
                  Retient la chaleur<br />et la sueur
                </p>
              </div>
            </div>

            {/* Row 7: Finitions */}
            <div className="sbws-r">
              <div className="sbws-c1" style={{ padding: "22px 12px 18px" }}>
                <img
                  src="/images/s/files/1/1005/5368/7319/files/008_1623c223-65ec-496a-9711-61d9abe43c69.svg"
                  alt=""
                  loading="lazy"
                  style={{ width: "24px" }}
                />
                <p className="sbws-lab">Finitions</p>
              </div>
              <div className="sbws-c2" style={{ padding: "16px 12px 27px" }}>
                <CheckIconCurvd />
                <p className="sbws-mid">Passepoil &amp; boutons soignés</p>
              </div>
              <div className="sbws-c3" style={{ padding: "12px 10px 10px" }}>
                <CrossIconOrdinary />
                <p className="sbws-rt">
                  Coutures fragiles<br />qui se défont
                </p>
              </div>
            </div>

            <div className="sbws-foot">
              <p className="sbws-h1c" aria-hidden="true">&nbsp;</p>
              <p className="sbws-capb" aria-hidden="true">&nbsp;</p>
            </div>
          </div>

          <div className="sbws-shades !block mt-8 text-center">
            <img
              src="/images/s/files/1/0845/5893/8309/files/010.svg"
              alt="Available colors"
              loading="lazy"
              className="sbws-sw mx-auto"
            />
            <p className="sbws-avail text-center">DISPONIBLE EN DIFFÉRENTS COLORIS FLORAUX</p>
          </div>
        </div>
      </div>
    </section>
  );
};
