"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, Menu, X, Calendar, Phone } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import Button from "../ui/button";

const NAV_ITEMS = [
  { name: "Services", href: "/services" },
  { name: "Clinic Tech", href: "/technology" },
  { name: "Dr. Mansi", href: "/doctor" },
  { name: "Before & After", href: "/gallery" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact & Location", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Monitor scroll height to transform navigation opacity dynamically
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isHomeTop = pathname === "/" && !isScrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 md:px-8 py-4 ${
        isScrolled
          ? "bg-brand-cream/90 backdrop-blur-md border-b border-brand-teal/10 shadow-luxury"
          : isHomeTop
          ? "bg-gradient-to-b from-[#050C16]/70 to-transparent"
          : "bg-brand-cream/75 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Identity / Premium Wordmark */}
        <Link href="/" onClick={handleLogoClick} className="flex items-center space-x-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-brand-teal flex items-center justify-center shadow-premium-teal transition-transform group-hover:scale-105 duration-300">
            <Sparkles className="w-5 h-5 text-white animate-pulse-slow" />
          </div>
          <div>
            <span
              className={`font-serif font-bold text-xl md:text-2xl tracking-wide block leading-none transition-colors duration-300 ${
                isHomeTop ? "text-white" : "text-brand-navy"
              }`}
            >
              MASTER SMILES
            </span>
            <span className="font-sans font-semibold text-[10px] tracking-[0.25em] text-brand-teal block mt-0.5">
              DENTAL ART
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-7">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`font-sans text-sm font-medium transition-colors duration-300 relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-brand-teal after:origin-right after:scale-x-0 hover:after:scale-x-100 hover:after:origin-left after:transition-transform after:duration-300 ${
                  isActive
                    ? "text-brand-teal after:scale-x-100"
                    : isHomeTop
                    ? "text-white/90 hover:text-white"
                    : "text-brand-navy-light hover:text-brand-teal"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Call-to-Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href="tel:+919022024121"
            className={`flex items-center space-x-2 font-sans text-sm font-semibold transition-colors duration-300 mr-2 ${
              isHomeTop
                ? "text-white hover:text-brand-gold"
                : "text-brand-navy hover:text-brand-teal"
            }`}
          >
            <Phone className="w-4 h-4 text-brand-teal" />
            <span>090220 24121</span>
          </a>
          <Button
            onClick={() => router.push("/contact")}
            variant="primary"
            size="sm"
            className="flex items-center space-x-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Appointment</span>
          </Button>
        </div>

        {/* Mobile Navigation Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          suppressHydrationWarning
          className={`lg:hidden p-2 rounded-xl transition-colors ${
            isHomeTop
              ? "text-white hover:bg-white/10"
              : "text-brand-navy hover:bg-brand-teal/10"
          }`}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Glassmorphic Overlay Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-[73px] left-0 right-0 glass-card border-b border-brand-teal/10 shadow-luxury py-6 px-6 animate-fade-in flex flex-col space-y-6">
          <div className="flex flex-col space-y-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-sans text-base font-semibold text-brand-navy hover:text-brand-teal transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="h-[1px] bg-brand-teal/10 w-full" />
          <div className="flex flex-col space-y-4">
            <a
              href="tel:+919022024121"
              className="flex items-center justify-center space-x-2 text-brand-navy hover:text-brand-teal font-sans font-semibold py-3 border border-brand-teal/20 rounded-xl bg-white/50"
            >
              <Phone className="w-4 h-4 text-brand-teal" />
              <span>Call Clinic: 090220 24121</span>
            </a>
            <Button
              onClick={() => {
                setMobileMenuOpen(false);
                router.push("/contact");
              }}
              variant="primary"
              className="w-full flex items-center justify-center space-x-2 py-3"
            >
              <Calendar className="w-5 h-5" />
              <span>Request Appointment</span>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
