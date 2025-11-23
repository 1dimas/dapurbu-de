"use client";

import React, { useMemo, useState, useEffect } from "react";
import { SectionProvider, useSection } from "@/context/SectionContext";
import { CartProvider } from "@/context/CartContext";
import Ribbons from "@/components/Ribbons";

// Client-side component to handle dynamic elements like the ribbon background
function AppClientWrapper({ children }: { children: React.ReactNode }) {
  const { currentSection } = useSection();

  const targetColors = useMemo(() => {
    switch (currentSection) {
      case "hero":
        return ["#fce7f3", "#fbcfe8", "#f9a8d4"];
      case "products":
        return ["#f59e0b", "#fbbf24", "#fcd34d"];
      case "about":
        return ["#60a5fa", "#93c5fd", "#bfdbfe"];
      case "features":
        return ["#a78bfa", "#c4b5fd", "#ddd6fe"];
      case "testimonials":
        return ["#f472b6", "#fb7185", "#fda4af"];
      case "contact":
        return ["#4ade80", "#86efac", "#bbf7d0"];
      default:
        return ["#d1d5db", "#e5e7eb", "#f3f4f6"];
    }
  }, [currentSection]);

  const [currentColors, setCurrentColors] = useState(targetColors);

  useEffect(() => {
    const transition = setTimeout(() => {
      setCurrentColors(targetColors);
    }, 300);
    return () => clearTimeout(transition);
  }, [targetColors]);

  return (
    <div className="relative">
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: -1,
          pointerEvents: "none",
        }}
      >
        <Ribbons
          baseThickness={30}
          colors={currentColors}
          speedMultiplier={0.6}
          maxAge={800}
          enableFade={false}
          enableShaderEffect={true}
        />
      </div>
      {children}
    </div>
  );
}


// Provider wrapper component
export function LayoutProviders({ children }: { children: React.ReactNode }) {
  return (
    <SectionProvider>
      <CartProvider>
        <AppClientWrapper>{children}</AppClientWrapper>
      </CartProvider>
    </SectionProvider>
  );
}
