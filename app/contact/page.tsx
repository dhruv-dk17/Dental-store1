"use client";

import React from "react";
import { Phone, MapPin, Clock, Mail, ShieldAlert, Heart, Calendar } from "lucide-react";
import Header from "../../components/layout/header";
import Footer from "../../components/layout/footer";
import MobileCTA from "../../components/layout/mobile-cta";
import BookingForm from "../../components/home/booking-form";

export default function ContactPage() {
  return (
    <>
      <Header />

      <main className="min-h-screen bg-brand-cream/40 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="font-sans text-xs font-bold tracking-[0.25em] text-brand-teal uppercase">
              Clinic Coordinates
            </span>
            <h1 className="font-serif font-bold text-4xl md:text-5xl text-brand-navy tracking-wide">
              Contact & Clinical{" "}
              <span className="text-stroke-teal font-light block sm:inline">
                Appointments
              </span>
            </h1>
            <p className="font-sans text-brand-navy-gray text-base leading-relaxed">
              Connect with Master Smiles Dental Art in Surat. Reserve your diagnostic appointment below, map out directions to our Vesu clinic, or call our desk directly to coordinate immediate trauma care.
            </p>
          </div>

          {/* Core Info Layout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-stretch">
            
            {/* Left side: Directions, hours, and quick contacts */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              
              <div className="bg-white border border-brand-teal/10 rounded-3xl p-8 shadow-luxury space-y-6 flex-grow">
                <h3 className="font-serif font-bold text-xl text-brand-navy border-b border-brand-teal/10 pb-4">
                  Surat Practice Coordinates
                </h3>

                {/* Address item */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-sans text-[10px] font-bold tracking-widest text-brand-navy-gray uppercase block">Location</span>
                    <span className="font-sans text-sm text-brand-navy font-semibold leading-relaxed">
                      G-3, Master Smiles, Rajhans Sync,<br />
                      Vesu Main Road, Near Vesu Canal,<br />
                      Surat, Gujarat 395007
                    </span>
                  </div>
                </div>

                {/* Timings item */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-sans text-[10px] font-bold tracking-widest text-brand-navy-gray uppercase block">Working Hours</span>
                    <span className="font-sans text-sm text-brand-navy font-semibold leading-relaxed">
                      Monday – Saturday:<br />
                      09:30 AM – 01:30 PM<br />
                      04:30 PM – 08:30 PM
                    </span>
                    <span className="text-[11px] font-sans text-brand-gold font-bold block pt-1">
                      *Sundays: Severe Emergency Only
                    </span>
                  </div>
                </div>

                {/* Phone item */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-sans text-[10px] font-bold tracking-widest text-brand-navy-gray uppercase block">Phone / WhatsApp</span>
                    <a
                      href="tel:+919022024121"
                      className="font-serif font-bold text-base text-brand-teal hover:text-brand-navy block transition-colors"
                    >
                      +91 90220 24121
                    </a>
                  </div>
                </div>

                {/* Email item */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-sans text-[10px] font-bold tracking-widest text-brand-navy-gray uppercase block">Email Inquiries</span>
                    <a
                      href="mailto:contact@mastersmiles.com"
                      className="font-sans text-sm text-brand-navy font-semibold hover:text-brand-teal transition-colors"
                    >
                      contact@mastersmiles.com
                    </a>
                  </div>
                </div>

              </div>

              {/* Emergency notification box */}
              <div className="bg-rose-50 border border-rose-200 rounded-3xl p-6 flex items-start space-x-4 shadow-sm shrink-0">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-500 shrink-0">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-sm text-rose-900">24/7 Dental Trauma Coverage</h4>
                  <p className="font-sans text-xs text-rose-700/80 leading-relaxed">
                    If you are experiencing acute dental trauma, severe hemorrhage, or swelling, please call our primary line directly. Dr. Mansi Mehta handles immediate clinical emergency interventions.
                  </p>
                </div>
              </div>

            </div>

            {/* Right side: Render our active BookingForm component container */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              {/* Simply embed the active booking form component directly */}
              <div className="border border-brand-teal/10 rounded-3xl overflow-hidden shadow-luxury">
                {/* Note: We strip the outer section tag styling or padding because contact page frames it. Let's let BookingForm render itself */}
                <BookingForm />
              </div>
            </div>

          </div>

          {/* Interactive Google Map Box */}
          <div className="bg-white border border-brand-teal/10 rounded-3xl overflow-hidden shadow-luxury p-4 h-[450px] relative">
            <div className="absolute top-6 left-6 z-10 bg-brand-navy/90 backdrop-blur-sm text-white p-4 rounded-xl shadow-md border border-white/10 max-w-xs space-y-1">
              <h4 className="font-serif font-bold text-sm text-white">Master Smiles Clinic</h4>
              <p className="font-sans text-[11px] text-brand-cream/80 leading-relaxed">
                Ground Floor, Suite G-3, Rajhans Sync, Vesu Main Road, Near Vesu Canal, Surat. Valet parking active.
              </p>
            </div>
            
            {/* Actual Google Maps Embed Code for Vesu Main Road, Surat */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.439833547348!2d72.78160457604597!3d21.134907983115423!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0c1fc3b680749%3A0xe54d3f56f4d99c43!2sVesu%2C%20Surat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1716035000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-2xl"
            ></iframe>
          </div>

        </div>
      </main>

      <Footer />
      <MobileCTA />
    </>
  );
}
