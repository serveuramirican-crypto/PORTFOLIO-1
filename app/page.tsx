"use client";

import React, { useEffect, useState } from "react";
import { ProductDetailView } from "@/components/ProductDetailView";
import { ProductDetailView2 } from "@/components/PDP2/ProductDetailView2";
import { ProductDetailView3 } from "@/components/PDP3/ProductDetailView3";
import { ProductDetailView4 } from "@/components/PDP4/ProductDetailView4";

export default function HomePage() {
  const [activeView, setActiveView] = useState<"pdp1" | "pdp2" | "pdp3" | "pdp4">("pdp1");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const port = window.location.port;
      const search = window.location.search;

      if (port === "9000" || search.includes("pdp=4")) {
        setActiveView("pdp4");
      } else if (port === "6000" || port === "6001" || search.includes("pdp=3")) {
        setActiveView("pdp3");
      } else if (port === "5000" || search.includes("pdp=2")) {
        setActiveView("pdp2");
      } else {
        setActiveView("pdp1");
      }
    }
  }, []);

  if (activeView === "pdp4") {
    return <ProductDetailView4 />;
  }
  if (activeView === "pdp3") {
    return <ProductDetailView3 />;
  }
  if (activeView === "pdp2") {
    return <ProductDetailView2 />;
  }

  return <ProductDetailView />;
}
