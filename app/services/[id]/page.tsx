import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  Sparkles, 
  Calendar, 
  Phone, 
  ArrowLeft, 
  CheckCircle, 
  Info,
  Clock,
  Shield,
  Smile,
  ChevronDown
} from "lucide-react";
import Header from "../../../components/layout/header";
import Footer from "../../../components/layout/footer";
import MobileCTA from "../../../components/layout/mobile-cta";
import { SERVICES_DATA, getLucideIcon } from "../../../components/home/servicesData";
import Button from "../../../components/ui/button";

interface PageProps {
  params: Promise<{ id: string }>;
}

// Dynamic SEO Metadata Generation
export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const service = SERVICES_DATA.find((s) => s.id === id);
  if (!service) {
    return {
      title: "Treatment Not Found | Master Smiles Dental Art",
      description: "The requested dental treatment could not be found.",
    };
  }

  return {
    title: `${service.name} in Vesu, Surat | Master Smiles Dental Art`,
    description: `Get advanced, pain-free ${service.name.toLowerCase()} in Vesu, Surat led by Dr. Mansi. Real patient transformations, premium ${service.medicalDeepDive.materials.split(" ")[0]} materials, and 5-star digital care.`,
    keywords: `${service.name} Surat, dentist in Vesu, cosmetic dentistry Surat, dental clinic Surat, Dr Mansi Surat, best dental implants Surat`,
    openGraph: {
      title: `${service.name} | Master Smiles Dental Art Surat`,
      description: service.description,
      type: "website",
      images: [{ url: service.image }],
    }
  };
}

// Generate static params for all six services for superfast SSG loading
export async function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    id: service.id,
  }));
}

export default async function ServicePage({ params }: PageProps) {
  const { id } = await params;
  const service = SERVICES_DATA.find((s) => s.id === id);

  if (!service) {
    notFound();
  }

  const IconComponent = getLucideIcon(service.iconName);

  return (
    <>
      {/* Premium Sticky Navigation Header */}
      <Header />

      <main className="relative flex-grow bg-brand-cream pt-28 pb-20">
        
        {/* Dynamic decorative background lights */}
        <div className="absolute top-10 left-10 w-80 h-80 rounded-full bg-brand-teal/5 blur-3xl" />
        <div className="absolute top-1/2 right-10 w-96 h-96 rounded-full bg-brand-gold/5 blur-3xl" />

        {/* SECTION 1: Editorial Hero & Fast-Specs */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-16 relative z-10">
          
          {/* Back link */}
          <Link 
            href="/#services" 
            className="inline-flex items-center space-x-2 text-brand-teal hover:text-brand-teal-hover transition-colors font-sans text-sm font-semibold mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Treatments</span>
          </Link>

          {/* Grid: Header Text on Left, Luxury visual on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Title & summary column */}
            <div className="lg:col-span-7 space-y-6">
              <span className="font-sans text-xs font-bold tracking-[0.25em] text-brand-teal uppercase bg-brand-teal/5 border border-brand-teal/10 rounded-full px-4 py-1.5 inline-block">
                {service.category} Dentistry
              </span>
              
              <h1 className="font-serif font-bold text-3xl md:text-5xl lg:text-6xl text-brand-navy tracking-wide leading-tight">
                {service.name}
              </h1>

              <p className="font-sans text-brand-navy-gray text-base md:text-lg leading-relaxed max-w-xl">
                {service.description}
              </p>

              {/* Bullet quick list of top metrics */}
              <div className="grid grid-cols-2 gap-4 max-w-md pt-4">
                <div className="flex items-center space-x-3 bg-white/60 border border-brand-teal/5 rounded-xl p-3.5 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-brand-teal/5 flex items-center justify-center text-brand-teal shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-brand-navy-gray uppercase tracking-wider block font-semibold">Est. Duration</span>
                    <span className="font-sans text-xs font-bold text-brand-navy">{service.duration}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 bg-white/60 border border-brand-teal/5 rounded-xl p-3.5 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
                    <Smile className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-brand-navy-gray uppercase tracking-wider block font-semibold">Estimated Cost</span>
                    <span className="font-sans text-xs font-bold text-brand-navy">{service.price.split(" ")[0]}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual presentation column */}
            <div className="lg:col-span-5">
              <div className="bg-white border-2 border-brand-teal/10 rounded-3xl p-4 md:p-6 shadow-luxury hover:border-brand-teal/20 transition-colors group relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-teal via-brand-gold to-brand-teal" />
                
                {/* Image container */}
                <div className="relative h-72 w-full rounded-2xl overflow-hidden bg-brand-cream border border-brand-teal/5 mb-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={service.image} 
                    alt={service.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/30 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 w-10 h-10 rounded-xl bg-brand-teal text-white flex items-center justify-center shadow-lg">
                    <IconComponent className="w-5 h-5" />
                  </div>
                </div>

                {/* Quick value checklist */}
                <div className="space-y-3">
                  <h4 className="font-serif font-bold text-sm text-brand-navy tracking-wide uppercase">
                    Guaranteed Treatment Standards
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center space-x-2.5 text-xs text-brand-navy-gray font-sans">
                        <CheckCircle className="w-3.5 h-3.5 text-brand-teal shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>

        {/* SECTION 2: Storytelling Patient Transformation Case Study */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-20 relative z-10">
          <div className="bg-brand-navy text-white rounded-3xl p-6 md:p-12 shadow-luxury border border-brand-teal/15 relative overflow-hidden">
            {/* Background design elements */}
            <div className="absolute bottom-0 right-0 p-6 opacity-5 pointer-events-none">
              <Smile className="w-48 h-48 text-brand-teal" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              {/* Left Column: Patient narrative text */}
              <div className="lg:col-span-8 space-y-6">
                <span className="font-sans text-xs font-bold tracking-[0.25em] text-brand-gold uppercase bg-brand-gold/10 border border-brand-gold/20 rounded-full px-4 py-1.5 inline-block">
                  Case Study & Patient Journey
                </span>
                
                <h2 className="font-serif font-bold text-2xl md:text-4xl tracking-wide leading-snug">
                  From Discomfort to Absolute Radiance
                </h2>

                <div className="space-y-4">
                  <div className="border-l-2 border-red-500/50 pl-4 space-y-2">
                    <span className="text-[10px] text-red-400 font-bold uppercase tracking-wider block">The Challenge (Before)</span>
                    <p className="font-sans text-sm text-slate-300 leading-relaxed italic">
                      "{service.story.problem}"
                    </p>
                  </div>

                  <div className="border-l-2 border-brand-teal pl-4 space-y-2">
                    <span className="text-[10px] text-brand-teal font-bold uppercase tracking-wider block">The Result (After)</span>
                    <p className="font-sans text-sm md:text-base text-slate-100 font-medium leading-relaxed italic">
                      "{service.story.after}"
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <blockquote className="font-sans text-xs md:text-sm text-brand-gold/90 italic pl-4 border-l-2 border-brand-gold">
                    "{service.story.quote}"
                  </blockquote>
                </div>
              </div>

              {/* Right Column: Patient Profile details card */}
              <div className="lg:col-span-4 bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-brand-gold flex items-center justify-center text-brand-navy font-serif font-bold text-lg">
                    {service.story.patientName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-white">
                      {service.story.patientName}
                    </h4>
                    <p className="font-sans text-[10px] text-slate-400">
                      Surat, Gujarat Resident
                    </p>
                  </div>
                </div>

                <div className="h-[1px] bg-white/10" />

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-sans">
                    <span className="text-slate-400">Occupation</span>
                    <span className="text-slate-200 font-semibold">{service.story.occupation.split(",")[0]}</span>
                  </div>
                  <div className="flex justify-between text-xs font-sans">
                    <span className="text-slate-400">Location</span>
                    <span className="text-slate-200 font-semibold">Vesu, Surat</span>
                  </div>
                  <div className="flex justify-between text-xs font-sans">
                    <span className="text-slate-400">Treatment Received</span>
                    <span className="text-brand-teal font-bold">{service.name.split("&")[0].split(" ")[0]}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* SECTION 3: Clinical Deep-Dive & Step-by-Step Procedure */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Side: Medical overview and materials (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="font-serif font-bold text-2xl text-brand-navy tracking-wide uppercase">
                Clinical Overview
              </h3>
              
              <p className="font-sans text-brand-navy-gray text-sm md:text-base leading-relaxed">
                {service.medicalDeepDive.overview}
              </p>

              {/* Bio-materials used */}
              <div className="bg-white border border-brand-teal/10 rounded-2xl p-6 space-y-3">
                <span className="font-sans text-[10px] font-bold tracking-widest text-brand-gold uppercase block">
                  Bio-Compatible Materials
                </span>
                <p className="font-sans text-xs text-brand-navy font-semibold leading-relaxed">
                  {service.medicalDeepDive.materials}
                </p>
              </div>

              {/* High-Tech Equipment */}
              <div className="space-y-3">
                <span className="font-sans text-[10px] font-bold tracking-widest text-brand-navy-gray uppercase block">
                  Advanced Technology Employed
                </span>
                <div className="space-y-2">
                  {service.medicalDeepDive.clinicalTech.map((tech, idx) => (
                    <div key={idx} className="flex items-center space-x-2.5 text-xs text-brand-navy font-sans bg-brand-cream/80 border border-brand-teal/5 p-3 rounded-xl">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-teal shrink-0" />
                      <span>{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side: Step-by-Step Timeline (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <h3 className="font-serif font-bold text-2xl text-brand-navy tracking-wide uppercase pl-4 border-l-4 border-brand-teal">
                Procedure Timeline & Steps
              </h3>

              <div className="relative pl-6 border-l border-brand-teal/20 space-y-8 ml-4 pt-2">
                {service.medicalDeepDive.steps.map((step, idx) => (
                  <div key={idx} className="relative group">
                    
                    {/* Circle timeline dot */}
                    <div className="absolute -left-[31px] top-0 w-4.5 h-4.5 rounded-full bg-white border-2 border-brand-teal flex items-center justify-center text-[10px] font-sans font-bold text-brand-teal shadow-sm group-hover:bg-brand-teal group-hover:text-white transition-colors duration-300">
                      {idx + 1}
                    </div>

                    <div className="bg-white/70 backdrop-blur-sm border border-brand-teal/10 rounded-2xl p-5 shadow-sm group-hover:border-brand-teal/30 hover:shadow-premium-teal transition-all duration-400">
                      <h4 className="font-serif font-bold text-sm md:text-base text-brand-navy group-hover:text-brand-teal transition-colors">
                        {step.title}
                      </h4>
                      <p className="font-sans text-xs text-brand-navy-gray leading-relaxed mt-2">
                        {step.description}
                      </p>
                    </div>

                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* SECTION 4: Fine-specs Table */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-20 relative z-10">
          <h3 className="font-serif font-bold text-2xl text-brand-navy tracking-wide uppercase text-center mb-8">
            Technical Specifications
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.specs.map((spec, idx) => (
              <div key={idx} className="bg-white/80 backdrop-blur-sm border border-brand-teal/10 rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                <span className="font-sans text-[10px] font-bold text-brand-navy-gray uppercase tracking-widest block mb-2">
                  {spec.label}
                </span>
                <span className="font-serif font-bold text-sm md:text-base text-brand-teal leading-snug">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 5: Treatment-specific FAQs Accordion */}
        <div className="max-w-4xl mx-auto px-4 mb-20 relative z-10">
          <h3 className="font-serif font-bold text-2xl text-brand-navy tracking-wide uppercase text-center mb-8">
            Frequently Asked Questions
          </h3>

          <div className="space-y-4">
            {service.faqs.map((faq, idx) => (
              <details 
                key={idx} 
                className="bg-white/80 border border-brand-teal/10 rounded-2xl group transition-all duration-300 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer font-serif font-bold text-sm md:text-base text-brand-navy hover:text-brand-teal transition-colors list-none select-none">
                  <span>{faq.question}</span>
                  <span className="w-8 h-8 rounded-xl bg-brand-teal/5 flex items-center justify-center text-brand-teal group-open:rotate-180 transition-transform duration-300">
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </summary>
                <div className="p-6 pt-0 border-t border-brand-teal/5 font-sans text-xs md:text-sm text-brand-navy-gray leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* SECTION 6: Appointment CTA Glass Card Banner */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="bg-gradient-to-br from-brand-teal/10 via-brand-cream/80 to-brand-gold/10 border border-brand-teal/20 rounded-3xl p-8 md:p-16 text-center shadow-luxury relative overflow-hidden">
            {/* Floating sparkle icon */}
            <div className="w-16 h-16 rounded-2xl bg-brand-teal flex items-center justify-center text-white mx-auto shadow-premium-teal mb-6">
              <Sparkles className="w-8 h-8 animate-pulse-slow" />
            </div>

            <h2 className="font-serif font-bold text-2xl md:text-4xl text-brand-navy tracking-wide leading-tight max-w-2xl mx-auto">
              Ready to begin your custom smile transformation?
            </h2>

            <p className="font-sans text-brand-navy-gray text-xs md:text-sm leading-relaxed max-w-lg mx-auto mt-4">
              Schedule your specialized consultation for {service.name} with Dr. Mansi. Book online below or call our Vesu clinic directly.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4 mt-8">
              <Link href={`/?service=${encodeURIComponent(service.id)}#booking`}>
                <Button variant="primary" size="lg" className="w-full sm:w-auto space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Book Consultation Online</span>
                </Button>
              </Link>

              <a href="tel:+919022024121" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-brand-teal text-brand-teal space-x-2">
                  <Phone className="w-5 h-5" />
                  <span>Call 090220 24121</span>
                </Button>
              </a>
            </div>

          </div>
        </div>

      </main>

      {/* Global structured footer */}
      <Footer />

      {/* Persistent action bottom bar for mobile users */}
      <MobileCTA />
    </>
  );
}
