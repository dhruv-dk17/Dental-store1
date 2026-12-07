"use client";

import React, { useState, useEffect } from "react";
import { Phone, MessageSquare, Calendar } from "lucide-react";

export default function MobileCTA() {
  const [isVisible, setIsVisible] = useState(false);

  // Fade in the floating CTA when the user scrolls past the hero section
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight * 0.8) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 md:hidden w-[90%] max-w-sm">
      <div className="bg-brand-navy/90 backdrop-blur-lg border border-brand-teal/20 rounded-full py-2 px-3 shadow-luxury flex items-center justify-between text-white font-sans">
        
        {/* Call Link */}
        <a
          href="tel:+919022024121"
          className="flex-1 flex items-center justify-center space-x-2 py-2 px-3 hover:bg-white/5 rounded-full transition-colors border-r border-white/10"
        >
          <Phone className="w-4 h-4 text-brand-teal animate-bounce" />
          <span className="text-xs font-bold tracking-wide">Call Clinic</span>
        </a>

        {/* Form Quick Anchor */}
        <button
          onClick={() => {
            const el = document.getElementById("booking");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          suppressHydrationWarning
          className="flex-1 flex items-center justify-center space-x-2 py-2 px-3 hover:bg-white/5 rounded-full transition-colors border-r border-white/10"
        >
          <Calendar className="w-4 h-4 text-brand-gold" />
          <span className="text-xs font-bold tracking-wide">Schedule</span>
        </button>

        {/* WhatsApp Link */}
        <a
          href="https://wa.me/919022024121?text=Hello%20Master%20Smiles%20Dental%20Art!%20I%20would%20like%20to%20inquire%20about%20your%20treatments."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center space-x-2 py-2 px-3 hover:bg-white/5 rounded-full transition-colors text-emerald-400 font-semibold"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="text-xs font-bold tracking-wide">WhatsApp</span>
        </a>

      </div>
    </div>
  );
}
