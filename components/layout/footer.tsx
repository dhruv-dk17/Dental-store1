import React from "react";
import { Sparkles, MapPin, Phone, Mail, Instagram, Clock, ShieldCheck, HeartHandshake } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-brand-navy text-white/90 pt-16 pb-8 border-t border-brand-teal/20 relative overflow-hidden">
      {/* Decorative luxury abstract radial backdrop */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-teal/5 rounded-full filter blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-gold/5 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 relative z-10">
        
        {/* Brand identity Column */}
        <div className="flex flex-col space-y-6">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl bg-brand-teal flex items-center justify-center shadow-premium-teal">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-serif font-bold text-lg md:text-xl tracking-wider text-white block leading-none">
                MASTER SMILES
              </span>
              <span className="font-sans font-semibold text-xs tracking-[0.25em] text-brand-teal block">
                DENTAL ART
              </span>
            </div>
          </div>
          <p className="text-white/70 font-sans text-sm leading-relaxed">
            Delivering high-end cosmetic smile designs and advanced clinical family dental treatments in Surat. Leading with 12+ years of expertise.
          </p>
          {/* Medical Trust badging */}
          <div className="flex items-center space-x-2 bg-white/5 border border-white/10 rounded-xl p-3">
            <ShieldCheck className="w-5 h-5 text-brand-gold shrink-0 animate-pulse-slow" />
            <span className="font-sans text-[11px] font-medium tracking-wide text-white/80">
              ISO 9001:2015 Sterile Class standards
            </span>
          </div>
        </div>

        {/* Treatment Quick Links */}
        <div>
          <h3 className="font-serif font-semibold text-base text-brand-gold tracking-wider uppercase mb-6">
            Procedures
          </h3>
          <ul className="space-y-3 font-sans text-sm text-white/75">
            <li>
              <a href="#services" className="hover:text-brand-teal transition-colors">Cosmetic Smile Makeover</a>
            </li>
            <li>
              <a href="#services" className="hover:text-brand-teal transition-colors">Veneers & Laminates</a>
            </li>
            <li>
              <a href="#services" className="hover:text-brand-teal transition-colors">Laser Teeth Whitening</a>
            </li>
            <li>
              <a href="#services" className="hover:text-brand-teal transition-colors">Pain-free Single Visit Root Canal</a>
            </li>
            <li>
              <a href="#services" className="hover:text-brand-teal transition-colors">Dental Implants (Full Mouth)</a>
            </li>
          </ul>
        </div>

        {/* Hours & Schedule */}
        <div>
          <h3 className="font-serif font-semibold text-base text-brand-gold tracking-wider uppercase mb-6">
            Clinic Hours
          </h3>
          <ul className="space-y-4 font-sans text-sm text-white/75">
            <li className="flex items-start space-x-3">
              <Clock className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block text-white">Monday – Saturday</span>
                <span className="text-white/80">10:00 AM – 1:00 PM</span>
                <span className="block text-white/80">5:00 PM – 8:00 PM</span>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <HeartHandshake className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold block text-brand-teal">Sunday</span>
                <span className="text-white/80">By Appointment Only</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div>
          <h3 className="font-serif font-semibold text-base text-brand-gold tracking-wider uppercase mb-6">
            Get In Touch
          </h3>
          <ul className="space-y-4 font-sans text-sm text-white/75">
            <li className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                206, Cannon Street 1, opposite Agam Arcade, Opp Jolly Residency, Vesu, Surat, Gujarat 395007
              </span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-5 h-5 text-brand-teal shrink-0" />
              <a href="tel:+919022024121" className="hover:text-brand-teal transition-colors font-semibold">
                +91 90220 24121
              </a>
            </li>
            <li className="flex items-center space-x-3">
              <Instagram className="w-5 h-5 text-brand-teal shrink-0" />
              <a
                href="https://instagram.com/mastersmilesdentalart"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-teal transition-colors"
              >
                @mastersmilesdentalart
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-white/75 font-sans relative z-10 gap-4">
        <p>© {currentYear} Master Smiles Dental Art. All Rights Reserved.</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <span className="text-white/30">|</span>
          <span className="text-brand-teal font-medium">Dr. Mansi Clinic Surat</span>
        </div>
      </div>
    </footer>
  );
}
