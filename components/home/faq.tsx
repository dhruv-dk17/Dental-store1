"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Sparkles, MessageCircleQuestion } from "lucide-react";
import Button from "../ui/button";

const FAQS = [
  {
    id: 1,
    question: "Is the first consultation or checkup free?",
    answer: "A comprehensive clinical dental checkup with Chief Surgeon Dr. Mansi is ₹500. This includes high-resolution digital intra-oral X-rays, fully detailed diagnostic mappings, and custom treatment planning."
  },
  {
    id: 2,
    question: "Do you provide predictive smile mockups before treatment?",
    answer: "Yes, our cosmetic smile makeover services include digital smile design assessments. We capture facial photos and teeth dimensions to create a predictive 3D mockup. You will review and approve your final smile layout before we fabricate the permanent eMax veneers."
  },
  {
    id: 3,
    question: "How long do eMax Porcelain Veneers last?",
    answer: "With routine clinical cleanings and daily flossing, high-end eMax Porcelain Veneers are highly durable and last 10 to 15+ years. They are crafted from custom pressed ceramic which is highly staining-resistant."
  },
  {
    id: 4,
    question: "Are dental implant surgeries painful?",
    answer: "No, implants are loaded under safe local anesthetics using computer-guided keyhole micro-surgeries. Most patients state the procedural pressure is milder than simple tooth extraction, and post-surgery sensitivity resolves within 2 to 3 days."
  },
  {
    id: 5,
    question: "What sterile class standards does your clinic maintain?",
    answer: "We strictly enforce absolute ISO sterile standards. We use advanced Class B vacuum autoclaves that eliminate 99.9% of microbial spores. Every surgical instrument is sealed in sterile indicator pouches and opened directly in front of the patient."
  }
];

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-brand-cream relative">
      <div className="max-w-4xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-4xl md:text-5xl text-brand-navy tracking-[-0.02em] leading-[1.08]">
            Common Clinical{" "}
            <span className="text-brand-teal block md:inline">
              Questions
            </span>
          </h2>
          <p className="font-sans text-brand-navy-gray text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Transparent explanations on treatment options, clinical standards, and dental fees at Master Smiles Dental Art.
          </p>
        </div>

        {/* Accordions List */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white border border-brand-teal/5 rounded-2xl overflow-hidden shadow-luxury hover:border-brand-teal/20 transition-all duration-300"
              >
                
                {/* Accordion header button */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  suppressHydrationWarning
                  className="w-full text-left py-5 px-6 md:px-8 flex items-center justify-between font-serif font-semibold text-brand-navy text-sm md:text-base tracking-wide hover:text-brand-teal transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-teal shrink-0 ml-4 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-brand-gold" : ""
                    }`}
                  />
                </button>

                {/* Accordion Content Panel */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-[300px] border-t border-brand-teal/5" : "max-h-0"
                  }`}
                >
                  <p className="font-sans text-xs md:text-sm text-brand-navy-gray leading-relaxed py-5 px-6 md:px-8 bg-brand-cream/10">
                    {faq.answer}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

        {/* View All FAQ Link */}
        <div className="mt-12 text-center">
          <Link href="/faq">
            <Button
              variant="outline"
              size="lg"
              className="border-brand-teal text-brand-teal hover:bg-brand-teal/5 flex items-center justify-center space-x-2 mx-auto"
            >
              <MessageCircleQuestion className="w-4 h-4 text-brand-teal" />
              <span>View All Frequently Asked Questions</span>
            </Button>
          </Link>
        </div>

      </div>
    </section>
  );
}
