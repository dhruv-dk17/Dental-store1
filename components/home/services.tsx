"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Tilt3DCard from "../animations/Tilt3DCard";
import { 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  Shield, 
  Award, 
  Layers, 
  BookOpen, 
  Calendar,
  Smile,
  AlertCircle,
  CheckCircle,
  Quote,
  User
} from "lucide-react";
import Button from "../ui/button";
import { SERVICES_DATA, ServiceData, getLucideIcon } from "./servicesData";

const CATEGORIES = ["All", "Cosmetic", "Restorations", "General"];

export default function Services() {
  const [activeTab, setActiveTab] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [storyState, setStoryState] = useState<"before" | "after">("before");
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const filteredServices = SERVICES_DATA.filter(
    (s) => activeTab === "All" || s.category === activeTab
  );

  // Safely clamp active index when category filters change
  useEffect(() => {
    setActiveIndex(0);
    setStoryState("before");
  }, [activeTab]);

  const activeService = filteredServices[activeIndex] || filteredServices[0];

  const handleNext = () => {
    setDirection(1);
    setStoryState("before");
    setActiveIndex((prev) => (prev + 1) % filteredServices.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setStoryState("before");
    setActiveIndex((prev) => (prev - 1 + filteredServices.length) % filteredServices.length);
  };

  const handleBookService = (serviceName: string) => {
    const selectEl = document.getElementById("service-select") as HTMLSelectElement;
    if (selectEl) {
      selectEl.value = serviceName;
      const event = new Event("change", { bubbles: true });
      selectEl.dispatchEvent(event);
    }
    
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const ActiveIcon = activeService ? getLucideIcon(activeService.iconName) : Sparkles;

  // Slide animations for storytelling panel
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.4, ease: "easeIn" }
    })
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-brand-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif font-bold text-4xl md:text-5xl text-brand-navy tracking-[-0.02em] leading-[1.08]">
            Advanced Treatments,{" "}
            <span className="text-brand-teal block md:inline">
              Storybook Smiles
            </span>
          </h2>
          <p className="font-sans text-brand-navy-gray text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Discover real-life smile transformations in Vesu, Surat, paired with modern micro-invasive treatments designed for safety and comfort.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex items-center justify-center space-x-2 md:space-x-4 mb-16 flex-wrap gap-y-2">
          {CATEGORIES.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              suppressHydrationWarning
              className={`font-sans text-xs md:text-sm font-semibold tracking-wider px-5 py-2.5 rounded-xl border transition-all duration-300 ${
                activeTab === tab
                  ? "bg-brand-teal border-brand-teal text-white shadow-premium-teal"
                  : "bg-white/70 border-brand-teal/10 text-brand-navy hover:bg-brand-teal/5 hover:border-brand-teal/20"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Dynamic Storytelling Carousel Split Layout */}
        {activeService && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch min-h-[580px]">
            
            {/* LEFT COLUMN: Patient Story / Storytelling Panel (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between bg-white/40 backdrop-blur-md border border-brand-teal/10 rounded-3xl p-6 md:p-10 shadow-luxury hover:border-brand-teal/20 transition-all duration-500 relative">
              <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                <Quote className="w-36 h-36 text-brand-teal" />
              </div>

              <div className="relative z-10 flex-grow flex flex-col justify-between">
                
                {/* Panel Header */}
                <div>
                  <div className="flex items-center space-x-2 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-brand-teal/5 flex items-center justify-center text-brand-teal border border-brand-teal/10">
                      <Smile className="w-4 h-4" />
                    </div>
                    <span className="font-sans text-xs font-bold uppercase tracking-widest text-brand-teal">
                      The Patient Journey
                    </span>
                  </div>

                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={activeService.id}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="space-y-6"
                    >
                      {/* Patient Persona Profile Block */}
                      <div className="flex items-center space-x-4 bg-brand-cream/60 rounded-2xl p-4 border border-brand-teal/5">
                        <div className="w-12 h-12 rounded-full bg-brand-teal flex items-center justify-center text-white font-serif font-bold text-lg shadow-premium-teal">
                          {activeService.story.patientName.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-serif font-bold text-brand-navy text-base leading-none">
                            {activeService.story.patientName}
                          </h4>
                          <p className="font-sans text-xs text-brand-navy-gray mt-1">
                            Age: {activeService.story.patientName === "Rajesh Patel" ? "54" : activeService.story.patientName === "Karan Shah" ? "29" : activeService.story.patientName === "Rohan Vyas" ? "35" : activeService.story.patientName === "Aishwarya Patel" ? "26" : "21"} • {activeService.story.occupation}
                          </p>
                        </div>
                      </div>

                      {/* Before / After Toggle Buttons */}
                      <div className="flex items-center p-1 bg-brand-cream/80 border border-brand-teal/5 rounded-xl w-fit">
                        <button
                          onClick={() => setStoryState("before")}
                          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                            storyState === "before"
                              ? "bg-brand-navy text-white shadow-luxury"
                              : "text-brand-navy-gray hover:text-brand-navy"
                          }`}
                        >
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>The Struggle (Before)</span>
                        </button>
                        <button
                          onClick={() => setStoryState("after")}
                          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                            storyState === "after"
                              ? "bg-brand-teal text-white shadow-premium-teal"
                              : "text-brand-navy-gray hover:text-brand-teal"
                          }`}
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>Transform (After)</span>
                        </button>
                      </div>

                      {/* Story Content Block */}
                      <div className="min-h-[160px] flex items-center">
                        <AnimatePresence mode="wait">
                          {storyState === "before" ? (
                            <motion.div
                              key="before"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ duration: 0.3 }}
                              className="space-y-3"
                            >
                              <h5 className="font-sans font-bold text-xs text-red-500 uppercase tracking-widest flex items-center space-x-2">
                                <span>●</span> <span>Severe Oral Discomfort & Confidence Loss</span>
                              </h5>
                              <p className="font-sans text-brand-navy-gray text-sm md:text-base leading-relaxed italic">
                                "{activeService.story.problem}"
                              </p>
                            </motion.div>
                          ) : (
                            <motion.div
                              key="after"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              transition={{ duration: 0.3 }}
                              className="space-y-3"
                            >
                              <h5 className="font-sans font-bold text-xs text-brand-teal uppercase tracking-widest flex items-center space-x-2">
                                <span>●</span> <span>Cosmetic Precision & Confident Smile Restoration</span>
                              </h5>
                              <p className="font-sans text-brand-navy text-sm md:text-base leading-relaxed font-medium italic">
                                "{activeService.story.after}"
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Premium Testimonial Quote */}
                      <div className="pt-6 border-t border-brand-teal/5 relative">
                        <Quote className="w-6 h-6 text-brand-gold absolute -top-3 left-4 bg-white px-1 shrink-0" />
                        <blockquote className="font-sans text-xs md:text-sm text-brand-navy-gray italic leading-relaxed pl-4 border-l-2 border-brand-gold/40">
                          "{activeService.story.quote}"
                        </blockquote>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Slider navigation buttons & Dot indicators */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-brand-teal/5">
                  <div className="flex items-center space-x-1.5">
                    {filteredServices.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setDirection(idx > activeIndex ? 1 : -1);
                          setActiveIndex(idx);
                        }}
                        className={`h-2.5 rounded-full transition-all duration-300 ${
                          idx === activeIndex
                            ? "w-8 bg-brand-teal"
                            : "w-2.5 bg-brand-teal/20 hover:bg-brand-teal/40"
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center space-x-3">
                    <button
                      onClick={handlePrev}
                      className="w-10 h-10 rounded-xl border border-brand-teal/10 hover:border-brand-teal bg-white flex items-center justify-center text-brand-navy hover:text-brand-teal hover:shadow-luxury transition-all duration-300"
                      aria-label="Previous service"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="w-10 h-10 rounded-xl border border-brand-teal/10 hover:border-brand-teal bg-white flex items-center justify-center text-brand-navy hover:text-brand-teal hover:shadow-luxury transition-all duration-300"
                      aria-label="Next service"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* RIGHT COLUMN: Service Details Card / Masterpiece (5 cols) */}
            <div className="lg:col-span-5 flex">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeService.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="w-full flex"
                >
                  <Tilt3DCard intensity={5} className="w-full flex">
                    <div className="bg-white border border-brand-teal/15 rounded-3xl overflow-hidden shadow-luxury hover:border-brand-teal/30 transition-all duration-500 flex flex-col justify-between w-full group relative">
                      {/* Decorative glowing gradient border line at top */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-teal via-brand-gold to-brand-teal-light z-10" />

                      {/* Image container with nice aspect ratio */}
                      <div className="relative h-60 w-full overflow-hidden bg-brand-cream">
                        <Image
                          src={activeService.image}
                          alt={activeService.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 40vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/65 to-transparent" />

                        <span className="absolute top-4 right-4 font-sans text-[10px] font-bold tracking-widest text-brand-navy uppercase bg-white/95 backdrop-blur-sm border border-brand-teal/10 px-3.5 py-1.5 rounded-full shadow-sm">
                          {activeService.category}
                        </span>

                        <div className="absolute bottom-4 left-4 flex items-center space-x-3 text-white">
                          <div className="w-10 h-10 rounded-xl bg-brand-teal flex items-center justify-center shadow-premium-teal text-white">
                            <ActiveIcon className="w-5 h-5" />
                          </div>
                          <h3 className="font-serif font-bold text-xl md:text-2xl drop-shadow-sm">
                            {activeService.name}
                          </h3>
                        </div>
                      </div>

                  {/* Card Content body */}
                  <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                    <div>
                      <p className="font-sans text-brand-navy-gray text-xs md:text-sm leading-relaxed mb-6">
                        {activeService.description}
                      </p>

                      {/* Pricing and time tags */}
                      <div className="grid grid-cols-2 gap-4 py-4 border-y border-brand-teal/5 bg-brand-cream/40 rounded-xl px-4 mb-6">
                        <div className="flex items-center space-x-2">
                          <span className="font-sans font-bold text-brand-navy text-sm">{activeService.price}</span>
                        </div>
                        <div className="flex items-center space-x-2 justify-end border-l border-brand-teal/10 pl-4">
                          <Calendar className="w-4 h-4 text-brand-teal shrink-0" />
                          <span className="font-sans text-xs font-semibold text-brand-navy">{activeService.duration}</span>
                        </div>
                      </div>

                      {/* Bullet benefits */}
                      <ul className="space-y-2 mb-8">
                        {activeService.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-center space-x-2.5 text-xs font-sans text-brand-navy-gray">
                            <CheckCircle className="w-3.5 h-3.5 text-brand-teal shrink-0" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Quick navigation to Details or Booking */}
                    <div className="space-y-3 pt-4 border-t border-brand-teal/5">
                      <Link href={`/services/${activeService.id}`} className="w-full">
                        <Button
                          variant="outline"
                          className="w-full justify-center space-x-2 border-brand-teal text-brand-teal hover:bg-brand-teal hover:text-white"
                        >
                          <BookOpen className="w-4 h-4" />
                          <span className="text-xs">Read Full Treatment Details</span>
                        </Button>
                      </Link>

                      <Button
                        onClick={() => handleBookService(activeService.name)}
                        variant="primary"
                        className="w-full justify-center space-x-2"
                      >
                        <Calendar className="w-4 h-4" />
                        <span className="text-xs">Schedule Consultation</span>
                      </Button>
                    </div>

                  </div>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        )}

        {/* Explore All Services Directory CTA */}
        <div className="mt-16 text-center">
          <Link href="/services">
            <Button
              variant="outline"
              size="lg"
              className="border-brand-teal text-brand-teal hover:bg-brand-teal/5 flex items-center justify-center space-x-2 mx-auto"
            >
              <span>Explore All Specialties Directory</span>
            </Button>
          </Link>
        </div>

      </div>
    </section>
  );
}
