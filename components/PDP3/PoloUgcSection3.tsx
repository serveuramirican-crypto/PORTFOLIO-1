"use client";

import React from "react";
import Image from "next/image";

interface UgcCard {
  id: string;
  image: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
}

const UGC_STORIES: UgcCard[] = [
  {
    id: "story-1",
    image: "/curvd_assets/pdp3/hero_1.webp",
    name: "Alexandre T.",
    role: "Verified Buyer",
    location: "Casablanca",
    quote: "Genuinely blown away by the quality. It weighs almost nothing yet keeps me completely warm in cold winds. 10/10 purchase.",
    rating: 5,
  },
  {
    id: "story-2",
    image: "/curvd_assets/pdp3/shape_3.webp",
    name: "Marc B.",
    role: "Creative Director",
    location: "Rabat",
    quote: "The tailored silhouette is spot on — not puffy or boxy like typical winter jackets. Looks very sharp with denim and boots.",
    rating: 5,
  },
  {
    id: "story-3",
    image: "/curvd_assets/pdp3/XU52V4q.jpg",
    name: "Youssef L.",
    role: "Verified Buyer",
    location: "Marrakech",
    quote: "Packs down neatly into my travel backpack. Perfect for weekend trips and morning commutes. Fast 24h delivery!",
    rating: 5,
  },
  {
    id: "story-4",
    image: "/curvd_assets/pdp3/ZUaP3BY.jpg",
    name: "David K.",
    role: "Architect",
    location: "Tanger",
    quote: "Water beads right off the shell during light rain. The zipper and chin guard feel sturdy and durable. Highly recommend.",
    rating: 5,
  },
];

export const PoloUgcSection3: React.FC = () => {
  return (
    <section className="w-full bg-[#FAF7F5] py-14 sm:py-20 border-t border-b border-[#EFE8E2]">
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#A89180] mb-2">
            REAL REVIEWS • REAL WARMTH
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#252220] tracking-tight mb-3">
            See How Others Wear Their Polo Club Jacket
          </h2>
          <p className="text-sm sm:text-base text-[#6E635B]">
            From chilly morning commutes to weekend travels, discover why thousands trust our ultralight outerwear.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {UGC_STORIES.map((story) => (
            <div
              key={story.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#EFE8E2] flex flex-col hover:shadow-md transition-shadow duration-200"
            >
              <div className="relative aspect-[4/5] w-full bg-neutral-100 overflow-hidden">
                <Image
                  src={story.image}
                  alt={story.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(story.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 fill-[#A89180] text-[#A89180]"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#252220] leading-relaxed italic mb-4">
                    “{story.quote}”
                  </p>
                </div>
                <div className="pt-3 border-t border-[#F2ECE7] flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-[#252220]">{story.name}</p>
                    <p className="text-[11px] text-[#A89180]">{story.location}</p>
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-[#FAF7F5] text-[#704F30] rounded-full border border-[#EFE8E2]">
                    {story.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
