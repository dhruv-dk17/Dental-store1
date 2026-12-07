"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, Sparkles, CheckCircle2, ChevronRight, MessageSquare, ArrowRight } from "lucide-react";
import BeforeAfterSlider from "../../components/ui/before-after-slider";
import Header from "../../components/layout/header";
import Footer from "../../components/layout/footer";
import MobileCTA from "../../components/layout/mobile-cta";
import Button from "../../components/ui/button";
import { assetPath } from "../../lib/asset";

interface CaseStudy {
  id: number;
  category: "Cosmetic" | "Implants" | "Orthodontics" | "Whitening";
  title: string;
  procedure: string;
  doctorNotes: string;
  beforeImg: string;
  afterImg: string;
  beforeLabel: string;
  afterLabel: string;
  stats: string;
  duration: string;
}

const TRANSFORMATIONS: CaseStudy[] = [
  {
    id: 1,
    category: "Cosmetic",
    title: "Full Cosmetic Smile Makeover",
    procedure: "8 Custom eMax Porcelain Veneers",
    doctorNotes: "Patient presented with severe enamel chips, intrinsic tetracycline stains, and minor gaps. Reshaped and brightened using ultra-thin lithium disilicate porcelain veneers matched perfectly to facial dimensions for harmonious symmetry.",
    beforeImg: assetPath("/images/before-veneers.jpg"),
    afterImg: assetPath("/images/after-veneers.jpg"),
    beforeLabel: "Chipped & Discolored",
    afterLabel: "Symmetrical eMax Smile",
    stats: "Swiss eMax Porcelain",
    duration: "Completed in 2 Sessions"
  },
  {
    id: 2,
    category: "Implants",
    title: "Dental Implant Restoration",
    procedure: "German Titanium Implant + Crown",
    doctorNotes: "Restoration of a missing lower premolar. Used virtual implant planning software to place a Grade 5 titanium implant fixture without flap incisions. Completed restoration with a zirconia custom abutment and ceramic crown.",
    beforeImg: assetPath("/services/implants.png"),
    afterImg: assetPath("/services/veneers.png"),
    beforeLabel: "Guided Implant Plan",
    afterLabel: "Zirconia Crown Integrated",
    stats: "Biocompatible Titanium",
    duration: "Multi-stage (3 Months healing)"
  },
  {
    id: 3,
    category: "Orthodontics",
    title: "Clear Aligner Therapy",
    procedure: "Custom Digitally Guided Aligners",
    doctorNotes: "Correction of complex dental crowding and anterior open bite. Utilized high-precision computerized aligners to apply calculated physiological forces. Restored proper bite alignment and facial profile contour.",
    beforeImg: assetPath("/services/aligners.png"),
    afterImg: assetPath("/images/after-veneers.jpg"),
    beforeLabel: "Aligner Mapping",
    afterLabel: "Perfect Symmetrical Arch",
    stats: "Computer-Guided Aligners",
    duration: "Completed in 11 Months"
  },
  {
    id: 4,
    category: "Whitening",
    title: "Single-Visit Laser Bleaching",
    procedure: "Clinical Strength Laser Whitening",
    doctorNotes: "Correction of deep coffee, tea, and tobacco intrinsic organic staining. Applied medical-grade 35% Hydrogen Peroxide gel catalyzed with soft cold-laser activation, avoiding thermal tooth nerve irritation.",
    beforeImg: assetPath("/images/before-veneers.jpg"),
    afterImg: assetPath("/services/whitening.png"),
    beforeLabel: "Intrinsic Stains (Vita C3)",
    afterLabel: "8 Shades Brighter (Vita B1)",
    stats: "Non-Invasive Laser",
    duration: "Completed in 45 Minutes"
  }
];

export default function GalleryPage() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<"All" | "Cosmetic" | "Implants" | "Orthodontics" | "Whitening">("All");

  const filters = [
    { id: "All", label: "All Cases" },
    { id: "Cosmetic", label: "Veneers & Cosmetic" },
    { id: "Implants", label: "Implants & Restorations" },
    { id: "Orthodontics", label: "Orthodontics / Aligners" },
    { id: "Whitening", label: "Laser Whitening" }
  ] as const;

  const filteredCases = TRANSFORMATIONS.filter(
    (item) => activeFilter === "All" || item.category === activeFilter
  );

  return (
    <>
      <Header />

      <main className="min-h-screen bg-brand-cream/40 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="font-sans text-xs font-bold tracking-[0.25em] text-brand-teal uppercase">
              Clinical Casebook
            </span>
            <h1 className="font-serif font-bold text-4xl md:text-5xl text-brand-navy tracking-wide">
              Smile Transformations{" "}
              <span className="text-stroke-teal font-light block sm:inline">
                Before & After
              </span>
            </h1>
            <p className="font-sans text-brand-navy-gray text-base md:text-lg leading-relaxed">
              Explore real, unedited diagnostic records of patients treated at Master Smiles. Use the interactive gold slider handle on each card to compare the dental alignments and shade improvements.
            </p>
          </div>

          {/* Interactive Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-5 py-2.5 rounded-full font-sans text-sm font-semibold transition-all duration-300 ${
                  activeFilter === f.id
                    ? "bg-brand-teal text-white shadow-premium-teal scale-105"
                    : "bg-white text-brand-navy hover:bg-brand-teal/10 border border-brand-teal/10"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Case Studies Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {filteredCases.map((caseStudy) => (
              <div
                key={caseStudy.id}
                className="bg-white border border-brand-teal/10 rounded-3xl p-6 md:p-8 shadow-luxury flex flex-col justify-between hover:border-brand-teal/30 transition-all duration-500 group"
              >
                <div>
                  {/* Before/After Interactive Slider */}
                  <BeforeAfterSlider
                    beforeImage={caseStudy.beforeImg}
                    afterImage={caseStudy.afterImg}
                    beforeLabel={caseStudy.beforeLabel}
                    afterLabel={caseStudy.afterLabel}
                    className="h-[320px] md:h-[400px] w-full mb-6 rounded-2xl overflow-hidden shadow-md"
                  />

                  {/* Metadata */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-sans text-xs font-bold text-brand-teal uppercase tracking-widest bg-brand-teal/5 py-1.5 px-3.5 rounded-full border border-brand-teal/10">
                      {caseStudy.procedure}
                    </span>
                    <span className="font-sans text-xs font-semibold text-brand-gold tracking-wide flex items-center space-x-1">
                      <ShieldCheck className="w-4 h-4 text-brand-gold" />
                      <span>{caseStudy.duration}</span>
                    </span>
                  </div>

                  <h3 className="font-serif font-bold text-xl text-brand-navy leading-snug">
                    {caseStudy.title}
                  </h3>
                  
                  <div className="mt-3 bg-brand-cream/20 p-4 rounded-xl border border-brand-teal/5">
                    <span className="font-sans text-[10px] font-bold tracking-widest text-brand-navy-gray uppercase block mb-1">
                      Clinical Diagnostic Notes
                    </span>
                    <p className="font-sans text-brand-navy-gray text-xs md:text-sm leading-relaxed">
                      {caseStudy.doctorNotes}
                    </p>
                  </div>
                </div>

                {/* Consultation Booking Direct Connection */}
                <div className="mt-6 pt-4 border-t border-brand-teal/10 flex items-center justify-between">
                  <span className="text-[10px] font-sans font-medium text-brand-navy-gray">
                    *Genuine dental record documentation.
                  </span>
                  <Link
                    href="/contact"
                    className="font-sans text-xs font-bold text-brand-teal hover:text-brand-navy flex items-center space-x-2 transition-colors group-hover:translate-x-1 duration-300"
                  >
                    <span>Consult About This Treatment</span>
                    <ArrowRight className="w-4 h-4 text-brand-gold" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Banner */}
          <div className="bg-brand-navy text-white rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto shadow-premium relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-6">
              <h3 className="font-serif font-bold text-2xl md:text-3xl text-white">
                Visualize Your Precision Treatment Outcomes
              </h3>
              <p className="font-sans text-brand-cream/80 text-sm max-w-xl mx-auto leading-relaxed">
                Every smile correction is engineered individually. Using 3D computer design, Dr. Mansi can preview your final clinical smile contours before any procedure starts.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <Button
                  onClick={() => router.push("/contact")}
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Request Smile Assessment Consultation
                </Button>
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
