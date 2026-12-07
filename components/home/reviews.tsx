"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, MessageSquare, Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import KineticCounter from "../animations/KineticCounter";
import Tilt3DCard from "../animations/Tilt3DCard";

gsap.registerPlugin(ScrollTrigger);

const REVIEWS = [
  {
    id: 1,
    name: "Rajesh Shah",
    role: "Cosmetic Makeover Patient",
    stars: 5,
    text: "Dr. Mansi designed my smile with eMax porcelain veneers. The complete process was explained meticulously, and the outcome exceeded my expectations. Completely painless. Hands down the best cosmetic dentist in Surat!",
    date: "1 month ago"
  },
  {
    id: 2,
    name: "Priyanka Patel",
    role: "Single Visit Root Canal Patient",
    stars: 5,
    text: "I was extremely scared of root canal therapy, but Dr. Mansi made it completely pain-free using rotary micro-endodontics. The clinic is incredibly clean, and the sterile standards are hospital-grade. Thank you!",
    date: "2 weeks ago"
  },
  {
    id: 3,
    name: "Amit Gajiwala",
    role: "Straumann Implant Patient",
    stars: 5,
    text: "Swiss guided titanium implants. Pain-free micro-surgery and highly natural ceramic crown. Honest treatment estimates and absolute clinical integrity. Highly recommended for family dental restorations.",
    date: "3 months ago"
  },
  {
    id: 4,
    name: "Dr. Sandeep Desai",
    role: "Medical Professional",
    stars: 5,
    text: "As a fellow medical practitioner, I am highly critical of autoclave hygiene. Dr. Mansi maintains absolute pristine autoclave classes. Her cosmetic and clinical competence makes her my first recommendation.",
    date: "2 months ago"
  }
];

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reviews-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Auto-scroll testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const activeReview = REVIEWS[activeIndex];

  return (
    <section ref={sectionRef} id="reviews" className="py-24 md:py-32 bg-brand-navy text-white relative overflow-hidden">
      {/* Decorative luxury abstract radial highlights */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-brand-teal/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-gold/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header with verified Google star count */}
        <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between mb-16 gap-8 reviews-reveal">
          
          <div className="text-center lg:text-left max-w-xl">
            <h2 className="font-serif font-semibold text-4xl md:text-5xl text-white tracking-[-0.02em] leading-[1.08]">
              What Our Patients{" "}
              <span className="italic font-normal text-brand-gold block md:inline">
                Say About Us
              </span>
            </h2>
          </div>

          {/* Core Trust Stat card */}
          <Tilt3DCard intensity={6}>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex items-center space-x-6 shrink-0 shadow-luxury">
              <div className="flex flex-col text-center">
                <KineticCounter
                  end={5.0}
                  decimals={1}
                  className="font-serif font-bold text-4xl text-brand-gold leading-none"
                />
                <span className="font-sans text-xs text-white/80 tracking-wider uppercase mt-2">Google Rating</span>
              </div>
              <div className="h-10 w-[1px] bg-white/10" />
              <div>
                <div className="flex text-brand-gold mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                  ))}
                </div>
                <span className="font-sans text-xs font-semibold text-white/85">
                  <KineticCounter end={58} suffix="+" className="font-mono" /> Verified Patient Reviews
                </span>
              </div>
            </div>
          </Tilt3DCard>

        </div>

        {/* Testimonial Active Display Card */}
        <div className="max-w-4xl mx-auto relative px-4">
          <Quote className="absolute -top-12 -left-4 w-24 h-24 text-white/5 opacity-40 select-none pointer-events-none" />
          
          <div className="relative h-[280px] md:h-[240px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col justify-between h-full"
              >
                {/* 5-star row */}
                <div>
                  <div className="flex text-brand-gold mb-4">
                    {[...Array(activeReview.stars)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-brand-gold text-brand-gold" />
                    ))}
                  </div>
                  
                  {/* Testimonial Text */}
                  <p className="font-sans text-lg md:text-xl text-white/95 leading-relaxed">
                    “{activeReview.text}”
                  </p>
                </div>

                {/* Patient Profile Row */}
                <div className="flex items-center justify-between mt-6">
                  <div>
                    <span className="font-serif font-bold text-lg text-brand-teal block leading-none">
                      {activeReview.name}
                    </span>
                    <span className="font-sans text-xs text-white/80 tracking-wider uppercase mt-1.5 block">
                      {activeReview.role} • {activeReview.date}
                    </span>
                  </div>
                  
                  <div className="w-10 h-10 rounded-full bg-brand-teal/10 border border-brand-teal/20 flex items-center justify-center text-brand-teal shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Testimonial Sliders Manual controls */}
          <div className="flex items-center justify-end space-x-3 mt-10 border-t border-white/10 pt-6">
            
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-brand-teal hover:border-brand-teal hover:text-white transition-all flex items-center justify-center shrink-0"
              aria-label="Previous patient review"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-brand-teal hover:border-brand-teal hover:text-white transition-all flex items-center justify-center shrink-0"
              aria-label="Next patient review"
            >
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
