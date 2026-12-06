import React from "react";

export const ComfortPromise6: React.FC = () => {
  return (
    <section id="sb-capri-promise" className="py-12 sm:py-16">
      <div className="sbcp-wrap !flex !flex-col !items-center !justify-center !max-w-[720px] text-center mx-auto px-4">
        {/* Left image removed per request */}
        <div className="sbcp-text !pl-0 !max-w-[620px] flex flex-col items-center mx-auto text-center">
          <img
            className="sbcp-badge !mx-auto mb-3"
            src="/images/s/files/1/0775/8456/4359/files/002_5abbbfbd-d805-40cc-9ce3-4e29a3b88c30.png"
            alt="30-Day Money-Back Guarantee"
            loading="lazy"
            width="280"
            height="215"
          />
          <h2 className="sbcp-title !text-center after:!mx-auto">Our Comfort Promise</h2>
          <div className="sbcp-copy text-center">
            <p>These pieces were created to be the ones you reach for over and over.</p>
            <p>
              Should they fall short of the ease, self-assurance and flexibility you expected, return them within{" "}
              <strong>30 days and get all your money back.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
