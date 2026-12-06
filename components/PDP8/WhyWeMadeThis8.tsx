import React from "react";

export const WhyWeMadeThis8: React.FC = () => {
  return (
    <section id="sb-why-we-made" className="py-12 sm:py-16 bg-[#faf9f8]">
      <div className="max-w-[800px] mx-auto px-4 text-center">
        <p className="text-xs sm:text-sm font-bold text-[#A89180] uppercase tracking-widest mb-3">
          NOTRE VISION
        </p>
        <blockquote className="text-xl sm:text-2xl md:text-3xl font-medium text-[#2d2825] leading-relaxed italic mb-6">
          &ldquo;Women have long been led to believe that vibrant elegance and total comfort can&apos;t go together. We designed this printed kaftan dress to prove that you get both.&rdquo;
        </blockquote>
        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-8 bg-[#A89180]/40" />
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#4C423B]">
            ÉQUIPE DESIGN CURVD
          </p>
          <span className="h-[1px] w-8 bg-[#A89180]/40" />
        </div>
      </div>
    </section>
  );
};
