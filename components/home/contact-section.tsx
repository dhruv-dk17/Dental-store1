"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Compass } from "lucide-react";
import Button from "../ui/button";

export default function ContactSection() {
  const handleScrollToBooking = () => {
    const el = document.getElementById("booking");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="contact" className="py-24 bg-brand-cream relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif font-bold text-4xl md:text-5xl text-brand-navy tracking-[-0.02em] leading-[1.08]">
            Visit Our Premium{" "}
            <span className="text-brand-teal block md:inline">
              Surat Studio
            </span>
          </h2>
          <p className="font-sans text-brand-navy-gray text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Located in the heart of Vesu, Surat. Master Smiles Dental Art is accessible with dedicated visitor car parking.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Left Column: Details Cards */}
          <div className="lg:col-span-5 flex flex-col space-y-6 justify-between">
            
            <div className="space-y-6">
              
              {/* Address card */}
              <div className="bg-white border border-brand-teal/5 rounded-2xl p-6 shadow-luxury flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-brand-teal/5 border border-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-serif font-bold text-sm text-brand-navy block uppercase tracking-wider mb-1">
                    Clinic Address
                  </span>
                  <p className="font-sans text-xs md:text-sm text-brand-navy-gray leading-relaxed">
                    206, Cannon Street 1, opposite Agam Arcade, Opp Jolly Residency, Vesu, Surat, Gujarat 395007
                  </p>
                </div>
              </div>

              {/* Wayfinding directions helper */}
              <div className="bg-white border border-brand-teal/5 rounded-2xl p-6 shadow-luxury flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center text-brand-gold shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-serif font-bold text-sm text-brand-navy block uppercase tracking-wider mb-1">
                    Directions & Landmarks
                  </span>
                  <p className="font-sans text-xs md:text-sm text-brand-navy-gray leading-relaxed">
                    Located on Cannon Street 1, opposite Agam Arcade and Opposite Jolly Residency. Ground-level private parking is available for all dental patients.
                  </p>
                </div>
              </div>

              {/* Quick contact card */}
              <div className="bg-white border border-brand-teal/5 rounded-2xl p-6 shadow-luxury flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-brand-teal/5 border border-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0">
                  <Phone className="w-5 h-5 text-brand-teal" />
                </div>
                <div>
                  <span className="font-serif font-bold text-sm text-brand-navy block uppercase tracking-wider mb-1">
                    Direct Contact
                  </span>
                  <a href="tel:+919022024121" className="font-sans text-sm font-bold text-brand-teal hover:text-brand-teal-hover block">
                    090220 24121
                  </a>
                  <span className="font-sans text-[11px] text-brand-navy-gray block mt-1">
                    Call to reschedule, edit slot, or request directions.
                  </span>
                </div>
              </div>

            </div>

            {/* Direct Booking Trigger */}
            <div className="bg-brand-navy text-white rounded-2xl p-6 shadow-luxury">
              <span className="font-serif font-bold text-base text-brand-gold block tracking-wide mb-2">
                Need urgent care?
              </span>
              <p className="font-sans text-xs text-white/70 mb-4 leading-relaxed">
                If you are experiencing acute dental pain or tooth trauma, bypass the forms and contact us directly on our hotlines.
              </p>
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3">
                <Button
                  onClick={handleScrollToBooking}
                  variant="gold"
                  size="sm"
                  className="w-full text-xs font-bold"
                >
                  Book Dental Appointment
                </Button>
                <Link href="/contact" className="w-full">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-xs font-bold border-white/20 text-white hover:bg-white/10 flex items-center justify-center"
                  >
                    Contact Headquarters
                  </Button>
                </Link>
              </div>
            </div>

          </div>

          {/* Right Column: Responsive Google Map Iframe Wrap */}
          <div className="lg:col-span-7 relative">
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-brand-teal/15 rounded-3xl pointer-events-none transform -translate-x-1 translate-y-1" />
            
            <div className="relative h-[400px] lg:h-[480px] w-full rounded-3xl overflow-hidden shadow-luxury border border-brand-teal/10">
              
              {/* Responsive Google Maps Iframe matching Surat, Vesu Jolly Residency coordinates */}
              <iframe
                title="Master Smiles Dental Art Vesu Surat Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.439833501704!2d72.78426027581297!3d21.13488828054179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be053d2d0b57e79%3A0xe54e389e1fcae9!2sMaster%20Smiles%20Dental%20Art!5e0!3m2!1sen!2sin!4v1716035123956!5m2!1sen!2sin"
                className="w-full h-full border-0 absolute inset-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
