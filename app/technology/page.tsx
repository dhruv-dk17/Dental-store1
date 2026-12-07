"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Cpu, Database, Award, CheckCircle2, ChevronRight, Phone } from "lucide-react";
import Header from "../../components/layout/header";
import Footer from "../../components/layout/footer";
import MobileCTA from "../../components/layout/mobile-cta";
import Button from "../../components/ui/button";

export default function TechnologyPage() {
  const router = useRouter();

  const technologies = [
    {
      title: "Intraoral 3D Digital Scanner",
      description: "Our high-precision digital wand captures high-fidelity 3D models of your teeth in under two minutes. This replaces the highly uncomfortable physical putty-goop impressions, offering absolute scanning speed and a perfect foundation for custom aligners, veneers, and crowns.",
      benefit: "No gag reflex, millimeter-level fitting precision, and instant digital smile simulations."
    },
    {
      title: "Cordless Torque-Controlled Rotary Motor",
      description: "Root canal treatments are upgraded using state-of-the-art flexible Nickel-Titanium (NiTi) files driven by an electric, torque-controlled rotary engine. Canals are cleaned, disinfected, and prepped in a single session with clinical accuracy.",
      benefit: "Saves 50% treatment time, eliminates manual file scraping noise, and prevents canal breakage risks."
    },
    {
      title: "3D Cone Beam Computed Tomography (CBCT)",
      description: "Our ultra-low dose CBCT scanner provides high-resolution 3D radiographic records of your jawbone, teeth, sinuses, and adjacent nerve paths. Essential for plotting dental implant positions with absolute biological safety.",
      benefit: "Avoids surgical damage to nerve canals and provides 100% accurate bone density measurements."
    },
    {
      title: "Class-B Microprocessor Vacuum Autoclave",
      description: "To prevent microscopic cross-infection, all clinical instruments undergo a strict Class-B surgical autoclave cycle. Fractional pre-vacuum pulses force saturated steam deep into hollow instruments, ensuring 100% spore destruction.",
      benefit: "Hospital-grade protection against viruses, bacteria, and spores, validated by biological testing indicators."
    },
    {
      title: "Micro-Particle Air Polishing Jet",
      description: "Rather than scraping tooth enamel aggressively, we use a pressurized water-powder spray composed of medical-grade glycine and sodium bicarbonate micro-particles. Gently erases dense nicotine, coffee, and tea stains.",
      benefit: "Smooth, clean tooth surfaces without scratching natural enamel, with 100% comfort."
    }
  ];

  const steps = [
    { step: "01", title: "Ultrasonic Cavitation Cleanse", desc: "Instruments are submerged in an enzymatic tank where ultrasonic waves shatter surface debris and organic protein biofilms at a microscopic level." },
    { step: "02", title: "Manual Micro-Scrubbing & Dry", desc: "Surgical assistants clean hinges under running water and dry them completely to prevent chemical rust or residual mineral deposition." },
    { step: "03", title: "Hermetic Pouching with Thermal Seal", desc: "Instruments are sealed inside medical-grade sterilization pouches with heat-activated biological indicator strips." },
    { step: "04", title: "Class-B Fractional Autoclaving", desc: "pouches undergo fractional vacuum autoclaving at 134°C under high pressure. Packages remain vacuum sealed until opened directly in front of the patient." }
  ];

  return (
    <>
      <Header />

      <main className="min-h-screen bg-brand-cream/40 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="font-sans text-xs font-bold tracking-[0.25em] text-brand-teal uppercase">
              Surat's Most Modern Clinic
            </span>
            <h1 className="font-serif font-bold text-4xl md:text-5xl text-brand-navy tracking-wide">
              Advanced Clinical{" "}
              <span className="text-stroke-teal font-light block sm:inline">
                Technology
              </span>
            </h1>
            <p className="font-sans text-brand-navy-gray text-base md:text-lg leading-relaxed">
              Precision dentistry relies on precise data. At Master Smiles, we have retired painful traditional manual procedures, investing in modern computerized diagnostics and strict hospital-grade sterilization cycles.
            </p>
          </div>

          {/* Technology List Sections */}
          <div className="space-y-12 mb-20">
            {technologies.map((tech, idx) => (
              <div
                key={idx}
                className="p-8 bg-white rounded-2xl border border-brand-teal/10 shadow-luxury hover:border-brand-teal/20 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                {/* Text Details */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center space-x-3">
                    <span className="w-8 h-8 rounded-full bg-brand-teal/10 text-brand-teal flex items-center justify-center font-serif font-bold text-sm">
                      {idx + 1}
                    </span>
                    <h3 className="font-serif font-bold text-xl md:text-2xl text-brand-navy tracking-wide">
                      {tech.title}
                    </h3>
                  </div>
                  
                  <p className="font-sans text-sm md:text-base text-brand-navy-gray leading-relaxed">
                    {tech.description}
                  </p>

                  <div className="p-4 bg-brand-cream/35 border-l-4 border-brand-gold rounded-r-xl">
                    <span className="font-sans text-[10px] font-bold tracking-widest text-brand-navy block uppercase mb-1">
                      Primary Patient Benefit
                    </span>
                    <span className="font-sans text-xs text-brand-navy font-semibold">
                      {tech.benefit}
                    </span>
                  </div>
                </div>

                {/* Info Badge */}
                <div className="lg:col-span-4 bg-brand-navy text-white p-6 rounded-2xl flex flex-col justify-center space-y-4 h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-brand-teal/10 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="w-10 h-10 rounded-xl bg-brand-teal flex items-center justify-center">
                    <Cpu className="w-5 h-5 text-white" />
                  </div>
                  
                  <span className="font-sans text-[10px] font-bold tracking-widest text-brand-gold uppercase">
                    Sterility Standard
                  </span>
                  <span className="font-serif font-bold text-sm text-white tracking-wide">
                    Certified Medical Grade Biocompatibility
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* 4-Stage Sterilization Pipeline */}
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-brand-teal/10 shadow-luxury mb-16">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
              <span className="font-sans text-xs font-bold tracking-[0.25em] text-brand-teal uppercase">
                Safety Protocol
              </span>
              <h2 className="font-serif font-bold text-2xl md:text-3xl text-brand-navy tracking-wide">
                Our 4-Stage Instrument Sterility Pipeline
              </h2>
              <p className="font-sans text-xs md:text-sm text-brand-navy-gray">
                We implement a strict multi-layer surgical defense pipeline for every single patient contact, ensuring zero cross-contamination.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((s, idx) => (
                <div key={idx} className="p-5 bg-brand-cream/20 rounded-2xl border border-brand-teal/5 flex flex-col space-y-3">
                  <div className="font-serif font-bold text-3xl text-brand-gold">{s.step}</div>
                  <h4 className="font-serif font-bold text-sm text-brand-navy leading-snug">{s.title}</h4>
                  <p className="font-sans text-xs text-brand-navy-gray leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Action Trigger Card */}
          <div className="bg-brand-navy text-white rounded-3xl p-8 md:p-12 text-center shadow-premium relative overflow-hidden">
            <div className="absolute top-0 left-0 w-64 h-64 bg-brand-teal/10 rounded-full blur-3xl pointer-events-none" />
            <div className="max-w-2xl mx-auto space-y-6 relative z-10">
              <h2 className="font-serif font-bold text-2xl md:text-4xl text-white tracking-wide">
                Experience Digitally Guided Smile Care
              </h2>
              <p className="font-sans text-sm text-brand-cream/80 leading-relaxed">
                Schedule a diagnostic consultation with Dr. Mansi Mehta today. We will run an intraoral 3D digital scan of your mouth and map out your custom treatment plan in minutes.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button
                  onClick={() => router.push("/contact")}
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Book 3D Smile Scan Online
                </Button>
                <a
                  href="tel:+919022024121"
                  className="w-full sm:w-auto flex items-center justify-center space-x-2 border border-white/20 hover:bg-white/10 text-white font-sans font-bold px-8 py-4 rounded-full transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-gold" />
                  <span>Call 090220 24121</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
      <MobileCTA />
    </>
  );
}
