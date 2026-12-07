"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Award, GraduationCap, CheckCircle2, Heart, ShieldAlert, BookOpen, Sparkles, Star } from "lucide-react";
import Header from "../../components/layout/header";
import Footer from "../../components/layout/footer";
import MobileCTA from "../../components/layout/mobile-cta";
import Button from "../../components/ui/button";
import { assetPath } from "../../lib/asset";

export default function DoctorPage() {
  const router = useRouter();

  const achievements = [
    {
      icon: GraduationCap,
      title: "Academic Excellence",
      description: "Bachelor of Dental Surgery (B.D.S.) from the highly-reputed Government Dental College & Hospital, specializing in restorative surgeries and complex oral procedures."
    },
    {
      icon: Award,
      title: "Smile Design Training",
      description: "Certified eMax Porcelain Laminates and Smile Design Specialist under strict Swiss restorative and clinical cosmetic protocols."
    },
    {
      icon: BookOpen,
      title: "Advanced Implantology",
      description: "Post-graduate training in computer-guided minimally invasive dental implants, utilizing German biocompatible surgical workflows."
    },
    {
      icon: Star,
      title: "Professional Affiliations",
      description: "Active executive member of the Indian Dental Association (IDA), continuously advocating for high sterilization standards and progressive techniques."
    }
  ];

  return (
    <>
      <Header />

      <main className="min-h-screen bg-brand-cream/40 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          {/* Top Hero Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-20">
            
            {/* Left Column: Premium editorial doctor portrait */}
            <div className="lg:col-span-5 relative">
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-brand-gold/30 rounded-2xl pointer-events-none transform -translate-x-2 translate-y-2" />
              
              <div className="relative h-[480px] md:h-[600px] w-full rounded-2xl overflow-hidden shadow-luxury border border-brand-teal/10 group">
                <Image
                  src={assetPath("/images/dr-mansi.jpg")}
                  alt="Dr. Mansi Mehta - Chief Surgeon at Master Smiles"
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                
                {/* Floating Experience Badge */}
                <div className="absolute bottom-6 left-6 right-6 glass-card border border-white/20 rounded-xl p-4 flex items-center space-x-3 shadow-luxury">
                  <div className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center text-brand-navy shrink-0">
                    <Award className="w-5 h-5 text-brand-navy-dark" />
                  </div>
                  <div>
                    <span className="font-sans text-[10px] text-brand-navy-gray font-bold tracking-wider block uppercase">Experience</span>
                    <span className="font-serif font-bold text-sm text-brand-navy">12+ Years Clinical Practice</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Narrative details & biography */}
            <div className="lg:col-span-7 flex flex-col space-y-6">
              
              <h1 className="font-serif font-semibold text-4xl md:text-5xl text-brand-navy tracking-[-0.02em] leading-[1.08]">
                Dr. Mansi Mehta
                <span className="italic font-normal text-brand-teal block text-2xl md:text-3xl mt-1">
                  B.D.S. | Certified Implantologist &amp; Smile Designer
                </span>
              </h1>

              {/* Bio Highlights */}
              <div className="space-y-4 font-sans text-brand-navy-gray text-sm md:text-base leading-relaxed">
                <p className="font-semibold text-brand-navy text-base md:text-lg bg-brand-teal/5 border border-brand-teal/15 rounded-2xl p-5 italic">
                  “My clinical vision is built on precision and empathy. Every smile we restore at Master Smiles is meticulously analyzed using computerized 3D models to ensure perfect functional chewing forces and gorgeous natural facial symmetry.”
                </p>
                <p>
                  Since graduating from Government Dental College & Hospital, Dr. Mansi has dedicated over 12 years to perfecting cosmetic smile adjustments and dental implant restorations in Surat. She has earned a stellar reputation for handling complex full-mouth rehabs with outstanding clinical success.
                </p>
                <p>
                  Recognizing that visiting a clinic can cause apprehension, Dr. Mansi has carefully built a patient-first model. From high-definition digital cameras and cordless painless root canal rotary engines, to Class-B sterilization protocols, every single point of touch is refined to provide a calm, reassuring, and pain-free experience.
                </p>
              </div>

              {/* Clinical Achievements Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-brand-navy font-sans font-medium py-6 border-y border-brand-teal/10">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
                  <span>2,000+ Happy Smile Restorations</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
                  <span>Certified Swiss Laminate Procedures</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
                  <span>Painless Cordless Rotary RCT Specialist</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0" />
                  <span>100% Class-B Sterilization Protocols</span>
                </div>
              </div>

              {/* Direct Booking CTA */}
              <div className="pt-4">
                <Button
                  onClick={() => router.push("/contact")}
                  variant="primary"
                  size="lg"
                  className="flex items-center space-x-2"
                >
                  <Heart className="w-4 h-4 text-white" />
                  <span>Book Consultation With Dr. Mansi</span>
                </Button>
              </div>

            </div>

          </div>

          {/* Academic & Certifications Section */}
          <div className="mb-20">
            <h2 className="font-serif font-bold text-2xl md:text-3xl text-brand-navy tracking-wide mb-8 text-center">
              Clinical Credentials & Academic Foundation
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievements.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 bg-white rounded-2xl border border-brand-teal/10 shadow-luxury hover:border-brand-teal/30 transition-all duration-300 flex space-x-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-brand-teal/10 flex items-center justify-center shrink-0 text-brand-teal">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-serif font-bold text-base text-brand-navy leading-snug">
                        {item.title}
                      </h3>
                      <p className="font-sans text-xs md:text-sm text-brand-navy-gray leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Chief Surgeon's Philosophy Section */}
          <div className="bg-brand-navy text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-premium">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="max-w-3xl mx-auto space-y-6 text-center relative z-10">
              <span className="font-sans text-xs font-bold tracking-[0.25em] text-brand-gold uppercase">
                Clinical Principles
              </span>
              <h2 className="font-serif font-bold text-2xl md:text-3xl tracking-wide">
                Our Patient Comfort Blueprint
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                <div className="space-y-2">
                  <div className="text-brand-gold font-serif font-bold text-3xl">01.</div>
                  <h4 className="font-sans font-bold text-sm tracking-wider uppercase text-white">Absolute Hygiene</h4>
                  <p className="font-sans text-xs text-brand-cream/80 leading-relaxed">
                    Zero compromises on safety. We run surgical sterilization monitoring on all treatment files in Surat.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-brand-gold font-serif font-bold text-3xl">02.</div>
                  <h4 className="font-sans font-bold text-sm tracking-wider uppercase text-white">Biocompatible Materials</h4>
                  <p className="font-sans text-xs text-brand-cream/80 leading-relaxed">
                    We use exclusively medically pure materials, such as Grade 5 surgical titanium and lithium disilicate glass.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-brand-gold font-serif font-bold text-3xl">03.</div>
                  <h4 className="font-sans font-bold text-sm tracking-wider uppercase text-white">Painless Dentistry</h4>
                  <p className="font-sans text-xs text-brand-cream/80 leading-relaxed">
                    Combining digital precision, micro-anesthetics, and computer-guided placement to minimize patient distress.
                  </p>
                </div>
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
