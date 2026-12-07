"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate } from "animejs";

interface KineticCounterProps {
  end: number;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export default function KineticCounter({
  end,
  suffix = "",
  decimals = 0,
  className = "",
}: KineticCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(
    decimals > 0 ? end.toFixed(decimals) : String(end)
  );
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const obj = { val: 0 };
            animate(obj, {
              val: end,
              duration: 750,
              ease: "outExpo",
              onUpdate: () => {
                setDisplay(
                  decimals > 0
                    ? obj.val.toFixed(decimals)
                    : Math.round(obj.val).toLocaleString("en-IN")
                );
              },
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end, decimals]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}
