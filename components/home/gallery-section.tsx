"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BeforeAfterSlider from "../ui/before-after-slider";
import { Sparkles, Calendar, ShieldCheck } from "lucide-react";
import Button from "../ui/button";
import Tilt3DCard from "../animations/Tilt3DCard";
import { assetPath } from "../../lib/asset";

gsap.registerPlugin(ScrollTrigger);

const TRANSFORMATIONS = [
  {
    id: 1,
    title: "Full Cosmetic Smile Makeover",
    procedure: "8 Custom eMax Porcelain Veneers",
    doctorNotes:
      "Patient presented with chipped incisal edges, minor gaps, and enamel discoloration. Restored with ultra-thin 0.3mm porcelain veneers matched to facial dimensions.",
    beforeImg: assetPath("/images/before-veneers.jpg"),
    afterImg: assetPath("/images/after-veneers.jpg"),
    beforeLabel: "Chipped & Discolored",
    afterLabel: "Symmetrical eMax Smile",
    stats: "Completed in 2 Sessions",
  },
  {
    id: 2,
    title: "Dental Implant Restoration",
    procedure: "Swiss Straumann Implant + Ceramic Crown",
    doctorNotes:
      "Restoration of a missing premolar tooth. Utilized guided keyhole surgery for precise implant loading and natural porcelain crown matching adjacent enamel hue.",
    beforeImg: assetPath("/services/implants.png"),
    afterImg: assetPath("/services/veneers.png"),
    beforeLabel: "Missing Premolar Plan",
    afterLabel: "German Ceramic Crown",
    stats: "Lifetime Warranty",
  },
];

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gallery-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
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

  const handleScrollToBooking = () => {
    const el = document.getElementById("booking");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} id="gallery" className="py-24 md:py-32 bg-brand-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 gallery-reveal">
          <h2 className="font-serif font-semibold text-4xl md:text-5xl text-brand-navy tracking-[-0.02em] leading-[1.08]">
            Interactive Smile{" "}
            <span className="italic font-normal text-brand-teal block md:inline">
              Before &amp; After
            </span>
          </h2>
          <p className="font-sans text-brand-navy-gray text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Drag the gold handle horizontally to explore real clinical transformations crafted personally by Dr. Mansi Mehta.
          </p>
        </div>

        {/* Transformations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {TRANSFORMATIONS.map((caseStudy) => (
            <Tilt3DCard key={caseStudy.id} intensity={4} className="gallery-reveal flex">
              <div className="bg-white border border-brand-teal/10 rounded-3xl p-6 md:p-8 shadow-luxury flex flex-col justify-between hover:border-brand-teal/25 transition-all duration-300 group w-full">
              <div>
                {/* Interactive Slider element */}
                <BeforeAfterSlider
                  beforeImage={caseStudy.beforeImg}
                  afterImage={caseStudy.afterImg}
                  beforeLabel={caseStudy.beforeLabel}
                  afterLabel={caseStudy.afterLabel}
                  className="h-[320px] md:h-[380px] w-full mb-6"
                />

                {/* Case Study Metadata */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-sans text-xs font-bold text-brand-teal uppercase tracking-widest bg-brand-teal/5 py-1 px-3 rounded-full border border-brand-teal/10">
                    {caseStudy.procedure}
                  </span>
                  <span className="font-sans text-xs font-semibold text-brand-gold tracking-wide flex items-center space-x-1">
                    <ShieldCheck className="w-4 h-4 text-brand-gold" />
                    <span>{caseStudy.stats}</span>
                  </span>
                </div>

                <h3 className="font-serif font-bold text-xl text-brand-navy leading-snug">
                  {caseStudy.title}
                </h3>
                
                <p className="font-sans text-brand-navy-gray text-xs md:text-sm mt-3 leading-relaxed">
                  {caseStudy.doctorNotes}
                </p>
              </div>

              {/* Booking sync trigger */}
              <div className="mt-6 pt-4 border-t border-brand-teal/5 flex items-center justify-between">
                <span className="text-[11px] font-sans font-medium text-brand-navy-gray">
                  *Genuine, unedited patient results.
                </span>
                <button
                  onClick={handleScrollToBooking}
                  className="font-sans text-xs font-bold text-brand-teal hover:text-brand-teal-hover flex items-center space-x-2 transition-colors group-hover:underline"
                >
                  <span>Request Similar Transformation</span>
                  <Sparkles className="w-4 h-4 text-brand-gold" />
                </button>
              </div>

            </div>
            </Tilt3DCard>
          ))}
        </div>

        {/* Visual Call To Action Banner */}
        <div className="glass-card border border-brand-teal/10 rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto shadow-luxury">
          <h3 className="font-serif font-bold text-2xl md:text-3xl text-brand-navy mb-4">
            Curious what your perfect smile looks like?
          </h3>
          <p className="font-sans text-brand-navy-gray text-sm max-w-xl mx-auto mb-8 leading-relaxed">
            Schedule a digital smile assessment. Dr. Mansi will capture computer photos and create a predictive mockup matching your features.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <Button
              onClick={handleScrollToBooking}
              variant="gold"
              size="lg"
              className="w-full sm:w-auto flex items-center justify-center space-x-2"
            >
              <Calendar className="w-5 h-5" />
              <span>Schedule Smile Mockup</span>
            </Button>
            <Link href="/gallery" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full justify-center border-brand-teal text-brand-teal hover:bg-brand-teal/5 flex items-center justify-center space-x-2"
              >
                <span>View Full Smile Gallery</span>
              </Button>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
