import React from "react";
import Header from "../components/layout/header";
import HeroScrollSequence from "../components/HeroScrollSequence";
import Services from "../components/home/services";
import WhyChooseUs from "../components/home/why-choose-us";
import Doctor from "../components/home/doctor";
import GallerySection from "../components/home/gallery-section";
import Reviews from "../components/home/reviews";
import BookingForm from "../components/home/booking-form";
import FAQ from "../components/home/faq";
import ContactSection from "../components/home/contact-section";
import Footer from "../components/layout/footer";
import MobileCTA from "../components/layout/mobile-cta";

export default function Home() {
  return (
    <>
      {/* Luxury Navigation Header */}
      <Header />

      <main className="relative flex-grow">
        {/* Cinematic Scroll-Driven 3D Video Hero */}
        <HeroScrollSequence />

        {/* Treatment procedures showcase */}
        <Services />

        {/* Surgical hygiene & clinical standards */}
        <WhyChooseUs />

        {/* Lead cosmetic surgeon bio */}
        <Doctor />

        {/* Smile transformation comparison slider */}
        <GallerySection />

        {/* Google 5-star patient review deck */}
        <Reviews />

        {/* Secure WhatsApp logging booking form */}
        <BookingForm />

        {/* Clinical accordion FAQ list */}
        <FAQ />

        {/* Surat Vesu location details & map */}
        <ContactSection />
      </main>

      {/* Structured Details Footer */}
      <Footer />

      {/* Persistent Quick Action Mobile CTA Bar */}
      <MobileCTA />
    </>
  );
}
