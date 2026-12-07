"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShieldCheck, Cpu, Heart, CheckCircle2, Award, Zap } from "lucide-react";
import Button from "../ui/button";
import Tilt3DCard from "../animations/Tilt3DCard";

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "100% Sterile Class B Autoclave",
    description: "Every single tool goes through a rigorous multi-stage physical chemical vacuum sterilization. We comply strictly with global medical hygiene mandates.",
    tag: "Patient Safety"
  },
  {
    icon: Cpu,
    title: "Modern Rotary & Laser Dentistry",
    description: "Computerized apex locators and painless micro-motor rotary systems make root canal procedures fast. Safe cool-light laser tooth whitening shields enamel.",
    tag: "High Tech"
  },
  {
    icon: Heart,
    title: "Luxury Comfort & Care",
    description: "Our clinic is designed to feel like an inviting, peaceful space. We support anxiety-free treatments with gentle bedside support and warm medical staff.",
    tag: "Patient Experience"
  },
  {
    icon: Award,
    title: "5.0 Rated Google Credibility",
    description: "Voted Surat's most reliable premium dental care clinic with 58+ consecutive, genuine patient ratings. Trusted by families, professionals, and artists.",
    tag: "100% Verified"
  }
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".why-card-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="why-choose-us" className="py-24 md:py-32 bg-brand-navy text-white relative overflow-hidden">
      {/* Abstract luxurious background vector lights */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-teal/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-gold/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: High-end clinical statements */}
          <div className="lg:col-span-5 flex flex-col space-y-6 why-card-reveal">
            <h2 className="font-serif font-semibold text-4xl md:text-5xl text-white tracking-[-0.02em] leading-[1.08]">
              Hospital-Grade Sterilization. <br />
              <span className="italic font-normal text-brand-gold block mt-1">
                Digital Precision.
              </span>
            </h2>
            <p className="font-sans text-white/85 text-base leading-relaxed">
              At Master Smiles Dental Art, your hygiene and comfort represent our highest medical directive. We utilize computerized, micro-precise equipment to minimize chair-hours and ensure zero infection risks.
            </p>
            
            {/* Quick check bullets */}
            <div className="space-y-3 pt-4">
              <div className="flex items-center space-x-3 text-sm font-sans">
                <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
                <span className="text-white/85">Premium German CAD/CAM veneers</span>
              </div>
              <div className="flex items-center space-x-3 text-sm font-sans">
                <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
                <span className="text-white/85">Computerized painless micro-injections</span>
              </div>
              <div className="flex items-center space-x-3 text-sm font-sans">
                <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
                <span className="text-white/85">ISO sterile Class B vacuum autoclaves</span>
              </div>
            </div>

            {/* Learn more technology CTA */}
            <div className="pt-6">
              <Link href="/technology">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-brand-gold text-brand-gold hover:bg-brand-gold/10 flex items-center space-x-2 justify-center"
                >
                  <Zap className="w-4 h-4 text-brand-gold" />
                  <span>Explore Our Technology</span>
                </Button>
              </Link>
            </div>

          </div>

          {/* Right Column: Bento Features grid */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Tilt3DCard key={idx} intensity={6} className="why-card-reveal h-full">
                  <div className="h-full bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/10 hover:border-brand-teal/40 hover:shadow-premium-teal transition-all duration-500 group relative overflow-hidden">
                    {/* Glowing gold dot accent */}
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gold absolute top-4 right-4 animate-pulse-slow" />
                    
                    <div className="w-12 h-12 rounded-xl bg-brand-teal/10 border border-brand-teal/20 flex items-center justify-center text-brand-teal mb-6 group-hover:scale-105 transition-transform duration-300">
                      <Icon className="w-6 h-6 text-brand-teal" />
                    </div>
                    
                    <span className="font-mono text-[10px] font-semibold tracking-widest text-brand-teal uppercase block mb-2">
                      {item.tag}
                    </span>
                    
                    <h3 className="font-serif font-semibold text-xl text-white group-hover:text-brand-gold transition-colors">
                      {item.title}
                    </h3>
                    
                    <p className="font-sans text-white/85 text-sm mt-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Tilt3DCard>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
