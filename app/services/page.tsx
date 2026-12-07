"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Tag, CheckCircle2, ShieldCheck, Sparkles, AlertCircle } from "lucide-react";
import { SERVICES_DATA, ServiceData, getLucideIcon } from "../../components/home/servicesData";
import Header from "../../components/layout/header";
import Footer from "../../components/layout/footer";
import MobileCTA from "../../components/layout/mobile-cta";

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<"All" | "Cosmetic" | "Restorations" | "General">("All");

  const categories = [
    { id: "All", label: "All Specialties" },
    { id: "Cosmetic", label: "Cosmetic Smile Design" },
    { id: "Restorations", label: "Restorative Precision" },
    { id: "General", label: "General & Preventive" }
  ] as const;

  const filteredServices = SERVICES_DATA.filter(
    (service) => activeCategory === "All" || service.category === activeCategory
  );

  return (
    <>
      <Header />

      <main className="min-h-screen bg-brand-cream/40 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="font-sans text-xs font-bold tracking-[0.25em] text-brand-teal uppercase">
              Clinical Catalog
            </span>
            <h1 className="font-serif font-bold text-4xl md:text-5xl text-brand-navy tracking-wide">
              Our Specialized{" "}
              <span className="text-stroke-teal font-light block sm:inline">
                Treatments
              </span>
            </h1>
            <p className="font-sans text-brand-navy-gray text-base md:text-lg leading-relaxed">
              Experience dental excellence under Chief Surgeon Dr. Mansi Mehta. We combine advanced 3D diagnostics, surgical-grade sterility, and biocompatible materials for precise clinical outcomes in Surat.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full font-sans text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat.id
                    ? "bg-brand-teal text-white shadow-premium-teal scale-105"
                    : "bg-white text-brand-navy hover:bg-brand-teal/10 border border-brand-teal/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Grid Layout of Treatments */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => {
              const IconComponent = getLucideIcon(service.iconName);
              
              return (
                <div
                  key={service.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-brand-teal/10 shadow-luxury hover:shadow-premium transition-all duration-500 flex flex-col h-full"
                >
                  {/* Card Image Wrapper */}
                  <div className="relative h-60 w-full overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Category Label Overlay */}
                    <div className="absolute top-4 left-4 bg-brand-navy/85 backdrop-blur-sm text-brand-gold font-sans text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-brand-gold/30">
                      {service.category === "Cosmetic" ? "Smile Design" : service.category}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 md:p-8 flex flex-col flex-grow space-y-5">
                    {/* Header: Icon + Title */}
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-brand-teal/10 flex items-center justify-center shrink-0">
                        <IconComponent className="w-6 h-6 text-brand-teal" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-lg md:text-xl text-brand-navy tracking-wide leading-snug group-hover:text-brand-teal transition-colors">
                          {service.name}
                        </h3>
                      </div>
                    </div>

                    {/* Brief clinical overview */}
                    <p className="font-sans text-sm text-brand-navy-gray leading-relaxed flex-grow">
                      {service.description}
                    </p>

                    {/* Specifications Quick View Badges */}
                    <div className="grid grid-cols-2 gap-3 py-4 border-y border-brand-teal/10 bg-brand-cream/20 rounded-xl px-3">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-brand-teal shrink-0" />
                        <span className="font-sans text-xs text-brand-navy font-semibold">{service.duration}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Tag className="w-4 h-4 text-brand-gold shrink-0" />
                        <span className="font-sans text-xs text-brand-navy font-semibold">{service.price.replace("Starting from ", "")}</span>
                      </div>
                    </div>

                    {/* Key Clinical Benefits checklist */}
                    <div className="space-y-2">
                      <span className="font-sans text-[10px] font-bold tracking-widest text-brand-navy-gray uppercase block">Key Clinical Outcomes</span>
                      <ul className="space-y-1.5">
                        {service.benefits.slice(0, 2).map((benefit, idx) => (
                          <li key={idx} className="flex items-center space-x-2 text-xs font-sans text-brand-navy font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-brand-teal shrink-0" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Link button */}
                    <div className="pt-2">
                      <Link
                        href={`/services/${service.id}`}
                        className="w-full flex items-center justify-center space-x-2 bg-brand-navy hover:bg-brand-teal text-white py-3 rounded-xl font-sans text-xs font-semibold tracking-wider uppercase transition-colors duration-300 shadow-md group-hover:shadow-premium-teal"
                      >
                        <span>View Clinical Specifications</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Clinical Sterile Guarantee Badge */}
          <div className="mt-16 bg-white border border-brand-teal/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-luxury">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-brand-gold/10 flex items-center justify-center shrink-0 text-brand-gold">
                <ShieldCheck className="w-8 h-8 text-brand-gold" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-lg text-brand-navy">100% Surgical Sterility Guarantee</h4>
                <p className="font-sans text-xs text-brand-navy-gray leading-relaxed max-w-xl">
                  Every surgical procedure is carried out under absolute Class B clinical autoclave parameters. We use strictly biocompatible titanium, lithium disilicate, and zirconia components sourced from industry-leading Swiss & German partners.
                </p>
              </div>
            </div>
            <Link
              href="/technology"
              className="font-sans text-xs font-bold tracking-wider text-brand-teal hover:text-brand-navy uppercase shrink-0 transition-colors py-2 border-b border-brand-teal/30 hover:border-brand-navy"
            >
              Explore Our Sterilization Standards →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
      <MobileCTA />
    </>
  );
}
