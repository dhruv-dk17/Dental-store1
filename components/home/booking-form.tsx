"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Phone, Sparkles, CheckCircle2, ShieldAlert, Clock, ArrowRight } from "lucide-react";
import Button from "../ui/button";

const SERVICES = [
  "Select a Treatment",
  "Digital Veneers & eMax Laminates",
  "Advanced German Dental Implants",
  "Laser Teeth Whitening",
  "Pain-Free Root Canal (RCT)",
  "Invisible Clear Aligners",
  "Ultrasonic Scaling & Polish",
  "Comprehensive Dental Checkup",
];

const TIME_SLOTS = [
  "Select Time Slot",
  "10:00 AM – 11:00 AM",
  "11:00 AM – 12:00 PM",
  "12:00 PM – 01:00 PM",
  "05:00 PM – 06:00 PM",
  "06:00 PM – 07:00 PM",
  "07:00 PM – 08:00 PM",
];

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    service: "",
    extra_note: "", // Hidden Honeypot Field for Spam Prevention
  });

  const [todayDate, setTodayDate] = useState("");

  useEffect(() => {
    setTodayDate(new Date().toISOString().split("T")[0]);

    if (typeof window !== "undefined") {
      const searchParams = new URLSearchParams(window.location.search);
      const svcParam = searchParams.get("service");
      if (svcParam) {
        let targetService = "";
        switch (svcParam.toLowerCase()) {
          case "veneers":
            targetService = "Digital Veneers & eMax Laminates";
            break;
          case "implants":
            targetService = "Advanced German Dental Implants";
            break;
          case "whitening":
            targetService = "Laser Teeth Whitening";
            break;
          case "rct":
            targetService = "Pain-Free Root Canal (RCT)";
            break;
          case "aligners":
            targetService = "Invisible Clear Aligners";
            break;
          case "scaling":
            targetService = "Ultrasonic Scaling & Polish";
            break;
          default:
            const found = SERVICES.find(s => s.toLowerCase().includes(svcParam.toLowerCase()));
            if (found) targetService = found;
        }
        if (targetService) {
          setFormData((prev) => ({ ...prev, service: targetService }));
          
          // Smooth scroll to the booking section with a small delay to ensure loading has finished
          setTimeout(() => {
            const el = document.getElementById("booking");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }, 300);
        }
      }
    }
  }, []);

  const [isLoading, setIsLoading] = useState(false);
  const [successData, setSuccessData] = useState<{
    appointmentId: string;
    whatsappLink: string;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setErrorMsg("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Front-end validations
    if (!formData.name.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      setErrorMsg("Please enter a valid 10-digit phone number.");
      return;
    }
    if (!formData.date) {
      setErrorMsg("Please select a date.");
      return;
    }
    if (!formData.time || formData.time === "Select Time Slot") {
      setErrorMsg("Please select a time slot.");
      return;
    }
    if (!formData.service || formData.service === "Select a Treatment") {
      setErrorMsg("Please select a treatment.");
      return;
    }

    setIsLoading(true);

    const buildClientFallback = () => {
      const appointmentId = `APT-${Date.now().toString().slice(-6)}`;
      const msg = [
        `Hello Dr. Mansi (Master Smiles Dental Art),`,
        `I would like to book an appointment:`,
        `• Reference: ${appointmentId}`,
        `• Name: ${formData.name}`,
        `• Phone: ${formData.phone}`,
        `• Treatment: ${formData.service}`,
        `• Preferred Date: ${formData.date}`,
        `• Preferred Slot: ${formData.time}`,
      ].join("\n");
      return {
        appointmentId,
        whatsappLink: `https://wa.me/919022024121?text=${encodeURIComponent(msg)}`,
      };
    };

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setSuccessData({
            appointmentId: data.appointmentId,
            whatsappLink: data.whatsappLink,
          });
          setTimeout(() => {
            window.open(data.whatsappLink, "_blank");
          }, 2500);
          return;
        }
      }

      // Static hosting fallback (e.g., GitHub Pages)
      const fallback = buildClientFallback();
      setSuccessData(fallback);
      setTimeout(() => {
        window.open(fallback.whatsappLink, "_blank");
      }, 2500);
    } catch {
      const fallback = buildClientFallback();
      setSuccessData(fallback);
      setTimeout(() => {
        window.open(fallback.whatsappLink, "_blank");
      }, 2500);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="booking" className="py-24 bg-brand-cream relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Reassuring descriptions */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <h2 className="font-serif font-bold text-4xl md:text-5xl text-brand-navy tracking-[-0.02em] leading-[1.08]">
              Begin your path to a{" "}
              <span className="text-brand-teal block md:inline">
                radiant smile
              </span>
            </h2>

            <p className="font-sans text-brand-navy-gray text-base leading-relaxed">
              Reserving a consultation with Dr. Mansi Mehta is effortless. Submit your details to log your request, then proceed to WhatsApp to confirm your preferred slot.
            </p>

            {/* Quick trust checklist */}
            <div className="space-y-4 pt-4 border-t border-brand-teal/10">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                <div>
                  <span className="font-serif font-semibold text-sm text-brand-navy block">Secure Verification</span>
                  <span className="font-sans text-xs text-brand-navy-gray">Every appointment gets a unique APT tracking ID.</span>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-brand-teal shrink-0 mt-0.5" />
                <div>
                  <span className="font-serif font-semibold text-sm text-brand-navy block">Flexible Slots</span>
                  <span className="font-sans text-xs text-brand-navy-gray">Choose morning or evening schedules to match your lifestyle.</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-brand-teal/5 rounded-3xl p-6 md:p-10 shadow-luxury relative overflow-hidden">
              
              <AnimatePresence mode="wait">
                {!successData ? (
                  // The Core Inputs Form
                  <motion.form
                    key="booking-form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    
                    {/* Honeypot hidden input fields for anti-spam prevention */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="extra_note">Leave this empty</label>
                      <input
                        type="text"
                        id="extra_note"
                        name="extra_note"
                        value={formData.extra_note}
                        onChange={handleChange}
                        autoComplete="off"
                        suppressHydrationWarning
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Name Field */}
                      <div className="flex flex-col space-y-2">
                        <label className="font-sans text-xs font-bold tracking-wider text-brand-navy-gray uppercase">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          placeholder="Rajesh Patel"
                          value={formData.name}
                          onChange={handleChange}
                          className="font-sans text-sm border border-brand-teal/15 bg-brand-cream/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-teal transition-all text-brand-navy font-semibold"
                          required
                          suppressHydrationWarning
                        />
                      </div>

                      {/* Phone Field */}
                      <div className="flex flex-col space-y-2">
                        <label className="font-sans text-xs font-bold tracking-wider text-brand-navy-gray uppercase">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="090220 24121"
                          maxLength={15}
                          value={formData.phone}
                          onChange={handleChange}
                          className="font-sans text-sm border border-brand-teal/15 bg-brand-cream/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-teal transition-all text-brand-navy font-semibold"
                          required
                          suppressHydrationWarning
                        />
                      </div>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Email Field */}
                      <div className="flex flex-col space-y-2">
                        <label className="font-sans text-xs font-bold tracking-wider text-brand-navy-gray uppercase">
                          Email Address (Optional)
                        </label>
                        <input
                          type="email"
                          name="email"
                          placeholder="name@email.com"
                          value={formData.email}
                          onChange={handleChange}
                          className="font-sans text-sm border border-brand-teal/15 bg-brand-cream/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-teal transition-all text-brand-navy"
                          suppressHydrationWarning
                        />
                      </div>

                      {/* Service Dropdown */}
                      <div className="flex flex-col space-y-2">
                        <label className="font-sans text-xs font-bold tracking-wider text-brand-navy-gray uppercase">
                          Select Treatment *
                        </label>
                        <select
                          id="service-select"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="font-sans text-sm border border-brand-teal/15 bg-brand-cream/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-teal transition-all text-brand-navy font-semibold cursor-pointer"
                          required
                          suppressHydrationWarning
                        >
                          {SERVICES.map((srv) => (
                            <option key={srv} value={srv} disabled={srv.startsWith("Select")} suppressHydrationWarning>
                              {srv}
                            </option>
                          ))}
                        </select>
                      </div>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Preferred Date */}
                      <div className="flex flex-col space-y-2">
                        <label className="font-sans text-xs font-bold tracking-wider text-brand-navy-gray uppercase">
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          name="date"
                          min={todayDate || undefined}
                          value={formData.date}
                          onChange={handleChange}
                          className="font-sans text-sm border border-brand-teal/15 bg-brand-cream/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-teal transition-all text-brand-navy font-semibold"
                          required
                          suppressHydrationWarning
                        />
                      </div>

                      {/* Time Slot */}
                      <div className="flex flex-col space-y-2">
                        <label className="font-sans text-xs font-bold tracking-wider text-brand-navy-gray uppercase">
                          Preferred Hour *
                        </label>
                        <select
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          className="font-sans text-sm border border-brand-teal/15 bg-brand-cream/20 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-teal transition-all text-brand-navy font-semibold cursor-pointer"
                          required
                          suppressHydrationWarning
                        >
                          {TIME_SLOTS.map((t) => (
                            <option key={t} value={t} disabled={t.startsWith("Select")} suppressHydrationWarning>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>

                    </div>

                    {/* Error Display Bar */}
                    {errorMsg && (
                      <div className="flex items-center space-x-2 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl p-3 text-xs font-sans font-semibold">
                        <ShieldAlert className="w-4 h-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      variant="gold"
                      className="w-full py-4 text-base flex items-center justify-center space-x-2"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Sparkles className="w-5 h-5 animate-spin" />
                          <span>Generating Reservation ID...</span>
                        </>
                      ) : (
                        <>
                          <Calendar className="w-5 h-5" />
                          <span>Submit Appointment Request</span>
                        </>
                      )}
                    </Button>

                  </motion.form>
                ) : (
                  // Success State Popup
                  <motion.div
                    key="success-screen"
                    className="text-center py-8 space-y-6"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    
                    <div className="w-16 h-16 rounded-full bg-brand-teal/10 border border-brand-teal/20 flex items-center justify-center text-brand-teal mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif font-bold text-2xl text-brand-navy">
                        Appointment Logged Successfully!
                      </h3>
                      <p className="font-sans text-brand-navy-gray text-xs md:text-sm max-w-md mx-auto leading-relaxed">
                        Your slot request has been recorded. Your unique tracking reservation reference ID is:
                      </p>
                      
                      {/* Tracking ID Badge */}
                      <span className="inline-block bg-brand-teal text-white font-sans text-sm font-bold tracking-widest py-2 px-6 rounded-full shadow-premium-teal uppercase mt-2">
                        {successData.appointmentId}
                      </span>
                    </div>

                    <p className="font-sans text-xs text-brand-navy-gray italic">
                      Redirecting you to WhatsApp to coordinate your exact timing...
                    </p>

                    <div className="pt-4 max-w-sm mx-auto">
                      <a
                        href={successData.whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-500 hover:bg-emerald-600 text-white font-sans font-semibold tracking-wide py-3 px-6 rounded-xl flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20"
                      >
                        <Phone className="w-5 h-5 fill-white text-emerald-500" />
                        <span>Confirm via WhatsApp Now</span>
                        <ArrowRight className="w-4 h-4 text-white" />
                      </a>
                    </div>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
