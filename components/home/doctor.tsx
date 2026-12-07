"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, GraduationCap, CheckCircle2, Heart } from "lucide-react";
import Button from "../ui/button";
import Tilt3DCard from "../animations/Tilt3DCard";
import KineticCounter from "../animations/KineticCounter";
import { assetPath } from "../../lib/asset";

gsap.registerPlugin(ScrollTrigger);

export default function Doctor() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".doctor-reveal",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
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

  const handleScrollToBooking = () => {
    const el = document.getElementById("booking");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} id="doctor" className="py-24 md:py-32 bg-brand-cream relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* Section Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Premium editorial doctor portrait */}
          <div className="lg:col-span-5 relative doctor-reveal">
            <Tilt3DCard intensity={6}>
              <div className="relative">
                {/* Elegant overlapping gold luxury frame */}
                <div className="absolute -top-4 -left-4 w-full h-full border-2 border-brand-gold/30 rounded-2xl pointer-events-none transform -translate-x-2 translate-y-2" />

                <div className="relative h-[480px] md:h-[550px] w-full rounded-2xl overflow-hidden shadow-luxury border border-brand-teal/10 group">
                  <Image
                    src={assetPath("/images/dr-mansi.jpg")}
                    alt="Dr. Mansi Mehta - Chief Surgeon at Master Smiles Dental Art"
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    priority
                  />

                  {/* Bottom floating badge */}
                  <div className="absolute bottom-6 left-6 right-6 glass-card border border-white/25 rounded-xl p-4 flex items-center space-x-3 shadow-luxury">
                    <div className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center text-brand-navy shrink-0">
                      <Award className="w-5 h-5 text-brand-navy-dark" />
                    </div>
                    <div>
                      <span className="font-sans text-[10px] text-brand-navy-gray font-bold tracking-wider block uppercase">
                        Experience
                      </span>
                      <span className="font-serif font-bold text-base text-brand-navy">
                        <KineticCounter end={12} suffix="+" className="font-mono text-sm" /> Years Active Practice
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>

          {/* Right Column: Narrative details & biography */}
          <div className="lg:col-span-7 flex flex-col space-y-6 doctor-reveal">
            <h2 className="font-serif font-semibold text-4xl md:text-5xl text-brand-navy tracking-[-0.02em] leading-[1.08]">
              Meet Dr. Mansi Mehta —{" "}
              <span className="italic font-normal text-brand-teal block md:inline">
                Cosmetic Dentist &amp; Implantologist
              </span>
            </h2>

            <div className="flex flex-col space-y-4 font-sans text-brand-navy-gray text-sm md:text-base leading-relaxed">
              <p className="font-semibold text-brand-navy text-base md:text-lg">
                “Every smile is a blank canvas. My clinical commitment is to blend precise medical science with delicate cosmetic artistry to give you a natural, healthy smile that radiates confidence.”
              </p>
              <p>
                Dr. Mansi (B.D.S.) has spent the past 12 years elevating dental health in Gujarat. Specializing in high-end cosmetic makeovers, porcelain eMax veneers, titanium dental implants, and anxiety-free family dental treatments.
              </p>
            </div>

            {/* Qualifications highlights list */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-6 border-y border-brand-teal/10">
              
              <div className="flex items-start space-x-3">
                <GraduationCap className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                <div>
                  <span className="font-serif font-bold text-sm text-brand-navy block">B.D.S. Dental Surgery</span>
                  <span className="font-sans text-xs text-brand-navy-gray">Govt Dental College & Hospital</span>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Award className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <span className="font-serif font-bold text-sm text-brand-navy block">Certified Implantologist</span>
                  <span className="font-sans text-xs text-brand-navy-gray">Swiss eMax Smile Makeovers Specialist</span>
                </div>
              </div>

            </div>

            {/* Checklist of clinical achievements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-brand-navy font-sans font-medium">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
                <span>2,000+ Happy Smile Designs Completed</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
                <span>Specialized in 100% Pain-free Rotary RCT</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
                <span>Member of Indian Dental Association</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
                <span>Certified Swiss Implant systems</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-6 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <Button
                onClick={handleScrollToBooking}
                variant="primary"
                size="lg"
                className="flex items-center justify-center space-x-2"
              >
                <Heart className="w-4 h-4 text-white" />
                <span>Book Consultation</span>
              </Button>
              <Link href="/doctor" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full justify-center border-brand-teal text-brand-teal hover:bg-brand-teal/5 flex items-center justify-center space-x-2"
                >
                  <span>Read Full Biography</span>
                </Button>
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
