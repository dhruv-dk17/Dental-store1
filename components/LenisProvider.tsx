"use client";

import React, { useEffect, createContext, useContext } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => useContext(LenisContext);

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.25,
    });

    // Sync Lenis with GSAP ScrollTrigger without dispatching recursive window scroll events
    lenis.on("scroll", ScrollTrigger.update);

    let rafId: number;
    const scrollTick = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(scrollTick);
    };

    rafId = requestAnimationFrame(scrollTick);

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <>{children}</>;
}
