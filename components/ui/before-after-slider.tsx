"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Before Treatment",
  afterLabel = "Veneers Makeover",
  className = "",
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage [0, 100]
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    
    // Confining boundary values
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden select-none cursor-ew-resize rounded-2xl border border-brand-teal/10 shadow-luxury group ${className}`}
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
    >
      {/* "After" Image (Underneath) */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={afterImage}
          alt={afterLabel}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          priority
        />
        {/* Subtle pill badges */}
        <span className="absolute bottom-4 right-4 bg-brand-teal text-white text-xs font-sans font-bold py-1.5 px-3 rounded-full shadow-premium-teal uppercase tracking-wider">
          {afterLabel}
        </span>
      </div>

      {/* "Before" Image (Overlaid with clipping bounds) */}
      <div
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        {/* We use container width calculation for standard overlay alignment */}
        <div className="absolute inset-0 w-[800px] h-full" style={{ width: containerRef.current?.offsetWidth || '100%' }}>
          <Image
            src={beforeImage}
            alt={beforeLabel}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>
        <span className="absolute bottom-4 left-4 bg-brand-navy/80 text-white text-xs font-sans font-bold py-1.5 px-3 rounded-full backdrop-blur-sm border border-white/10 uppercase tracking-wider">
          {beforeLabel}
        </span>
      </div>

      {/* Center sliding splitter handle */}
      <div
        className="absolute inset-y-0 w-1 bg-white cursor-ew-resize z-10 flex items-center justify-center"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="before-after-handle w-10 h-10 rounded-full bg-brand-gold hover:bg-brand-gold-hover text-brand-navy flex items-center justify-center absolute transition-colors z-20">
          <MoveHorizontal className="w-5 h-5 text-brand-navy-dark" />
        </div>
      </div>
    </div>
  );
}
