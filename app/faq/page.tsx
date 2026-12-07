"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, ShieldCheck, Phone, ArrowRight } from "lucide-react";
import Link from "next/link";
import Header from "../../components/layout/header";
import Footer from "../../components/layout/footer";
import MobileCTA from "../../components/layout/mobile-cta";
import Button from "../../components/ui/button";

interface FAQItem {
  id: number;
  category: "Cosmetic" | "Restorations" | "General";
  question: string;
  answer: string;
}

const FAQS_LIST: FAQItem[] = [
  {
    id: 1,
    category: "General",
    question: "Is the first diagnostic dental consultation or checkup free?",
    answer: "A comprehensive diagnostic checkup with Chief Dentist Dr. Mansi Mehta is ₹500. This includes high-resolution digital intra-oral X-rays, detailed physical mouth scans, charting of all cavities, and a fully custom clinical treatment timeline."
  },
  {
    id: 2,
    category: "Cosmetic",
    question: "Do you provide predictive smile mockups before beginning veneers?",
    answer: "Yes, all our smile adjustments include high-end Digital Smile Design (DSD). We capture computerized jaw maps and facial expression photographs to render a high-fidelity 3D mockup. You will review and tweak your final smile contour before any permanent eMax veneer bonding takes place."
  },
  {
    id: 3,
    category: "Cosmetic",
    question: "How long do eMax Porcelain Laminates last? Do they stain?",
    answer: "With standard daily brushing and flossing, premium eMax Porcelain Laminates easily last 10 to 15+ years. Because they are baked from pressed glass-ceramic under high temperatures, they have a virtually non-porous glaze. They do not absorb smoking, coffee, or tea pigments."
  },
  {
    id: 4,
    category: "Restorations",
    question: "Is dental implant surgery painful? What is the recovery time?",
    answer: "No, dental implant placements are carried out under local computer-guided anesthetics. Most patients state the procedural pressure is milder than standard extraction. Flapless keyhole surgery keeps surgical incisions ultra-fine, and any post-surgical tenderness resolves within 48 to 72 hours."
  },
  {
    id: 5,
    category: "General",
    question: "What sterile parameters does your clinic maintain in Surat?",
    answer: "We maintain strict Class-B medical autoclave parameters. Hollow surgical tools undergo fractional pre-vacuum steam cycles at 134°C to fully eliminate microbial spores. Every surgical packet is hermetically sealed in indicator- pouches and opened directly in front of the patient."
  },
  {
    id: 6,
    category: "Cosmetic",
    question: "How many sessions are required for a complete smile correction?",
    answer: "A digital porcelain smile restoration is typically completed in just 2 clinical sessions. The first session involves scanning and preparing the teeth. The second session, scheduled 3 to 5 days later after robotic CAD/CAM milling, is for final bonding and curing."
  },
  {
    id: 7,
    category: "Restorations",
    question: "What brand of implants do you use? Are they warrantied?",
    answer: "We use exclusively premium Swiss Straumann and German Bego titanium implant systems. These are manufactured from medically pure Grade 5 cold-worked titanium. They come with an international lifetime implant warranty, recognized globally."
  },
  {
    id: 8,
    category: "General",
    question: "Can a root canal be completed in a single session?",
    answer: "Yes, using our cordless cordless torque-controlled rotary engines and advanced digital apex locators, over 90% of simple root canals are completed in a single session of 45 minutes, with zero pain."
  }
];

export default function FAQPage() {
  const [activeTab, setActiveTab] = useState<"All" | "Cosmetic" | "Restorations" | "General">("All");
  const [openId, setOpenId] = useState<number | null>(null);

  const tabs = [
    { id: "All", label: "All Questions" },
    { id: "Cosmetic", label: "Smile Corrections" },
    { id: "Restorations", label: "Implants & Restorations" },
    { id: "General", label: "Hygiene & General Care" }
  ] as const;

  const filteredFaqs = FAQS_LIST.filter(
    (faq) => activeTab === "All" || faq.category === activeTab
  );

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-brand-cream/40 pt-28 pb-20">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="font-sans text-xs font-bold tracking-[0.25em] text-brand-teal uppercase">
              Patient Helpdesk
            </span>
            <h1 className="font-serif font-bold text-4xl md:text-5xl text-brand-navy tracking-wide">
              Clinical & Billing{"  "}
              <span className="text-stroke-teal font-light block sm:inline">
                FAQ Directory
              </span>
            </h1>
            <p className="font-sans text-brand-navy-gray text-base leading-relaxed">
              Find transparent answers regarding our modern dental procedures, pricing structures, and sterility practices. If you have specific questions, feel free to call our Surat clinic desk.
            </p>
          </div>

          {/* Categorized Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setOpenId(null);
                }}
                className={`px-5 py-2.5 rounded-full font-sans text-xs md:text-sm font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-brand-teal text-white shadow-premium-teal scale-105"
                    : "bg-white text-brand-navy hover:bg-brand-teal/10 border border-brand-teal/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Dynamic Accordions Grid */}
          <div className="space-y-4 mb-16">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white border border-brand-teal/10 rounded-2xl overflow-hidden shadow-luxury hover:border-brand-teal/20 transition-all duration-500"
                >
                  {/* Header Button */}
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left py-5 px-6 md:px-8 flex items-center justify-between font-serif font-bold text-brand-navy text-sm md:text-base tracking-wide hover:text-brand-teal transition-colors"
                  >
                    <span className="flex items-center space-x-3">
                      <HelpCircle className="w-5 h-5 text-brand-teal/60 shrink-0" />
                      <span>{faq.question}</span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-brand-teal shrink-0 ml-4 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-brand-gold" : ""
                      }`}
                    />
                  </button>

                  {/* Panel Content */}
                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? "max-h-[300px] border-t border-brand-teal/10 bg-brand-cream/15" : "max-h-0"
                    }`}
                  >
                    <p className="font-sans text-xs md:text-sm text-brand-navy-gray leading-relaxed py-5 px-6 md:px-8">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Support Card Banner */}
          <div className="bg-brand-navy text-white rounded-3xl p-8 md:p-12 text-center shadow-premium relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-6">
              <h3 className="font-serif font-bold text-2xl md:text-3xl text-white">
                Have a customized query regarding your dental case?
              </h3>
              <p className="font-sans text-brand-cream/80 text-sm max-w-xl mx-auto leading-relaxed">
                Connect directly with our clinical assistants. Send us a scan or description of your case, and we will advise you on timelines, specifications, and pricing.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-brand-teal hover:bg-brand-teal/90 text-white font-sans font-bold px-8 py-4 rounded-full transition-colors"
                >
                  <span>Book Consultation & Diagnostics</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </Link>
                <a
                  href="tel:+919022024121"
                  className="w-full sm:w-auto flex items-center justify-center space-x-2 border border-white/20 hover:bg-white/10 text-white font-sans font-bold px-8 py-4 rounded-full transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-gold" />
                  <span>Call Surat Desk</span>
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
