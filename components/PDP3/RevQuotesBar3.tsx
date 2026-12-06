import React from "react";

const StarIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="#fff"
    className="inline-block"
  >
    <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.6 7-6.2-3.8-6.2 3.8 1.6-7L2 9.5l7.1-.6z" />
  </svg>
);

export const RevQuotesBar3: React.FC = () => {
  return (
    <div id="shopify-section-template--26949813928209__sb_rev_quotes" className="shopify-section">
      <div className="section-background"></div>
      <div
        className="section section--full-width spacing-style"
        style={{
          paddingBlockStart: 0,
          paddingBlockEnd: 0,
          paddingInlineStart: 0,
          paddingInlineEnd: 0,
        }}
      >
        <div className="sbot-cl">
          <div className="sbrq">
            <div className="sbrq__w">
              <div className="sbrq__i">
                <p className="sbrq__s">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />{" "}
                  <em>‘’Haven’t taken this jacket off all season. Warm without feeling heavy.’’</em>
                </p>
                <p className="sbrq__a">● Marcus T., Boston</p>
              </div>
              <div className="sbrq__i">
                <p className="sbrq__s">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />{" "}
                  <em>‘’The wind-resistant shell works wonders on cold morning commutes.’’</em>
                </p>
                <p className="sbrq__a">● Julian K., Chicago</p>
              </div>
              <div className="sbrq__i">
                <p className="sbrq__s">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />{" "}
                  <em>‘’Easily the best fitting puffer jacket I’ve owned. Super premium quality.’’</em>
                </p>
                <p className="sbrq__a">● David R., Denver</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
