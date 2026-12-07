import { Sparkles, Shield, Award, Layers, LucideIcon } from "lucide-react";
import { assetPath } from "../../lib/asset";

export interface ServiceStory {
  patientName: string;
  age: number;
  occupation: string;
  problem: string;
  after: string;
  quote: string;
}

export interface Step {
  title: string;
  description: string;
}

export interface MedicalDeepDive {
  overview: string;
  materials: string;
  clinicalTech: string[];
  steps: Step[];
}

export interface Spec {
  label: string;
  value: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ServiceData {
  id: string;
  name: string;
  category: "Cosmetic" | "Restorations" | "General";
  price: string;
  duration: string;
  description: string;
  image: string;
  benefits: string[];
  iconName: "Sparkles" | "Shield" | "Award" | "Layers";
  story: ServiceStory;
  medicalDeepDive: MedicalDeepDive;
  specs: Spec[];
  faqs: FAQ[];
}

export const SERVICES_DATA: ServiceData[] = [
  {
    id: "veneers",
    name: "Digital Veneers & eMax Laminates",
    category: "Cosmetic",
    price: "₹8,000 / tooth",
    duration: "2 Sessions",
    description: "Premium ultra-thin custom eMax porcelain layers crafted to reshape, brighten, and align your smile with perfect facial symmetry.",
    image: assetPath("/services/veneers.png"),
    benefits: ["Zero dental pain", "Highly stain resistant", "Facial symmetry matched"],
    iconName: "Sparkles",
    story: {
      patientName: "Aishwarya Patel",
      age: 26,
      occupation: "Software Engineer, Vesu",
      problem: "Aishwarya hid her smile in photos due to slight spacing and deep tetracycline teeth discoloration, feeling extremely self-conscious during foreign client video calls.",
      after: "After receiving our custom-crafted digital eMax veneers in just two sessions, Aishwarya got a flawless, highly natural radiant smile. Her confidence soared, and she now leads product presentations with a wide, confident smile.",
      quote: "Dr. Mansi gave me the smile I always dreamed of. The process was completely digital, transparent, and pain-free. Now, I smile with absolute pride!",
    },
    medicalDeepDive: {
      overview: "eMax Veneers represent the absolute pinnacle of conservative cosmetic dentistry. Crafted from Lithium Disilicate glass-ceramic, these premium, ultra-thin shells (ranging between 0.3mm to 0.5mm thickness) are bonded directly to the front surfaces of your teeth. They effectively rectify severe discoloration, chips, structural gaps, or mild misalignment with micro-invasive enamel preparation.",
      materials: "Premium IPS e.Max Lithium Disilicate (Ivoclar Vivadent, Liechtenstein). This glass-ceramic offers an exceptional flexural strength of 500 MPa and mimics natural enamel light transmittance perfectly.",
      clinicalTech: [
        "3D Digital Smile Design (DSD) simulation overlays",
        "High-definition intraoral 3D scans (zero-goop)",
        "Precision CAD/CAM laboratory ceramic milling"
      ],
      steps: [
        {
          title: "Comprehensive Digital Smile Scan",
          description: "We capture high-resolution 3D digital records of your teeth and facial expressions, overlaying a custom simulated smile outcome."
        },
        {
          title: "Micro-Conservative Preparation",
          description: "We shave an ultra-fine layer of enamel (approx. 0.3mm) with local computer-guided cooling. Temporary composite veneers are placed."
        },
        {
          title: "Robotic CAD/CAM Veneer Milling",
          description: "The custom-shaded eMax veneers are computer-milled and hand-finished by master dental ceramists for organic color graduation."
        },
        {
          title: "Precision Bonding & Final Curing",
          description: "We trial-fit, micro-adjust, and permanently bond the porcelain veneers using high-strength light-cured bio-resins."
        }
      ]
    },
    specs: [
      { label: "Material Composition", value: "Lithium Disilicate glass-ceramic" },
      { label: "Longevity / Lifespan", value: "12 to 15 Years (highly stain-proof)" },
      { label: "Tooth Preparation", value: "Minimal Enamel (0.3mm - 0.5mm)" },
      { label: "Sensitivity Risk", value: "Minimal (zero post-op sensitivity)" }
    ],
    faqs: [
      {
        question: "Does getting eMax veneers ruin your natural teeth?",
        answer: "Absolutely not. Unlike aggressive dental crowns, eMax veneers require minimal preparation. We only polish away 0.3mm to 0.5mm of the outer enamel layer. In some cases, we can even do 'no-prep' veneers, leaving your natural tooth completely untouched."
      },
      {
        question: "Can veneers stain over time from coffee or tea?",
        answer: "Porcelain veneers are highly glazed and virtually non-porous, making them extremely stain-resistant. They do not absorb pigments like natural teeth or composite bonding do. Your smile stays bright for years."
      },
      {
        question: "What happens if a veneer comes loose?",
        answer: "We use high-grade biological resin cements to create a chemical bond with the enamel, making debonding extremely rare. However, if a veneer does come loose, keep it safe and contact us immediately. We can easily re-bond it if the porcelain remains undamaged."
      }
    ]
  },
  {
    id: "implants",
    name: "Advanced German Dental Implants",
    category: "Restorations",
    price: "Starting from ₹25,000",
    duration: "Multi-stage",
    description: "Swiss & German titanium bone-integrated tooth replacements. Fully computer-guided surgical placing with natural ceramic crowns.",
    image: assetPath("/services/implants.png"),
    benefits: ["Lifetime stability", "Preserves jaw structure", "Natural chewing pressure"],
    iconName: "Shield",
    story: {
      patientName: "Rajesh Patel",
      age: 54,
      occupation: "Textile Businessman, Surat",
      problem: "Rajesh lost two lower molars due to advanced decay. He struggled with chewing his favorite Gujarati foods, avoided dining out at corporate events, and worried about his adjacent teeth drifting out of place.",
      after: "Using computerized 3D-guided surgical planning, Dr. Mansi placed advanced German titanium implants seamlessly. Rajesh fully recovered, restored 100% natural chewing force, and regained his vibrant lifestyle.",
      quote: "Getting an implant sounded scary, but the computer-guided surgery was fast and completely pain-free. I can chew perfectly now, just like having natural teeth!",
    },
    medicalDeepDive: {
      overview: "Dental Implants represent the gold standard for restoring missing teeth. An implant consists of a biocompatible titanium cylinder placed surgically into the jawbone, acting as a structural anchor. Over a few months, it undergoes 'Osseointegration'—literally fusing with your natural bone. A custom zirconia abutment and crown are then attached to complete a tooth replica.",
      materials: "Grade 5 Cold-Worked Biocompatible Titanium alloy (Ti-6Al-4V) from leading German partners. Extremely resilient and non-reactive in biological environments.",
      clinicalTech: [
        "Cone Beam Computed Tomography (CBCT) 3D bone imaging",
        "Virtual surgical placement planning software",
        "Custom 3D-printed drill guides for millimeter precision"
      ],
      steps: [
        {
          title: "3D Bone Density Evaluation",
          description: "We perform a digital CBCT scan to verify bone density, mapping nerve tracts and blood vessels to plan the safe path."
        },
        {
          title: "Computer-Guided Placement",
          description: "We place the titanium implant root into the bone using a custom 3D-printed guide, minimizing incision size and recovery time."
        },
        {
          title: "Osseointegration (Healing Period)",
          description: "The jawbone fuses around the titanium threads. This takes 3-4 months, during which a temporary cosmetic crown is placed."
        },
        {
          title: "Custom Abutment & Zirconia Crown",
          description: "We take a digital scan of the healed implant, fabricate a computer-designed custom zirconia crown, and screw it securely in place."
        }
      ]
    },
    specs: [
      { label: "Material Composition", value: "Grade 5 Medical Titanium & Zirconia" },
      { label: "Longevity / Lifespan", value: "Lifetime (with proper oral hygiene)" },
      { label: "Surgical Level", value: "Minimally Invasive (Local Anesthesia)" },
      { label: "Success Rate", value: "Over 98.5% clinical success rate" }
    ],
    faqs: [
      {
        question: "Is dental implant surgery painful?",
        answer: "Most patients are surprised by how comfortable the procedure is. We perform it under advanced localized computer-guided anesthesia. Post-operative discomfort is minimal and easily managed with standard mild painkillers for 2-3 days."
      },
      {
        question: "How long does the entire implant process take?",
        answer: "The active surgical placement takes only 30 to 45 minutes per implant. However, the biological osseointegration process takes 3 to 4 months. Once the implant is fully fused, the final zirconia crown is attached in just 2 quick appointments."
      },
      {
        question: "Am I too old to get a dental implant?",
        answer: "Age is rarely a limiting factor! As long as you have good systemic health, controlled diabetes (if diabetic), and adequate bone density, you are a prime candidate for implants. We routinely place implants in seniors to restore their biting quality."
      }
    ]
  },
  {
    id: "whitening",
    name: "Laser Teeth Whitening",
    category: "Cosmetic",
    price: "₹7,000",
    duration: "45 Minutes",
    description: "Advanced cool-light laser bleaching. Instantly lifts teeth 4-8 shades lighter in a single visit with customized zero-sensitivity formula.",
    image: assetPath("/services/whitening.png"),
    benefits: ["Instant results", "Enamel safe", "Includes post-care kit"],
    iconName: "Award",
    story: {
      patientName: "Karan Shah",
      age: 29,
      occupation: "Wedding Photographer, Surat",
      problem: "Karan was getting married in three days and wanted a radiant, memorable smile for his wedding portraits. Standard whitening toothpaste was useless, and he was terrified of standard chemical bleaching causing massive sensitivity.",
      after: "Using our advanced cool-light blue laser whitening machine, we lifted Karan's shade by 7 bright levels in exactly 45 minutes. His treatment featured zero sensitivity buffers, ensuring he smiled radiantly throughout his wedding.",
      quote: "Absolute game changer! 45 minutes, zero pain, and my teeth look incredibly clean and bright. The wedding pictures came out absolutely spectacular!",
    },
    medicalDeepDive: {
      overview: "Laser Teeth Whitening is a scientifically validated, high-speed cosmetic bleaching procedure. It involves applying a highly concentrated hydrogen peroxide bleaching gel onto the enamel, which is then activated by a highly targeted cool-light laser. The laser wavelength accelerates the oxidation reaction, safely breaking down organic pigment chains deep inside the enamel pores within minutes.",
      materials: "35% hydrogen peroxide gel with built-in potassium nitrate and amorphous calcium phosphate (ACP) sensitivity blocks.",
      clinicalTech: [
        "Advanced narrow-band cool-light cosmetic laser",
        "Liquid light-cured gingival dam barrier protection",
        "Post-treatment enamel remineralization minerals"
      ],
      steps: [
        {
          title: "Shade Analysis & Polish",
          description: "We determine your current tooth shade using a digital guide and perform a light polish to remove surface debris."
        },
        {
          title: "Gum & Lip Protection",
          description: "We apply a medical-grade liquid barrier to protect your gums and cure it with light, exposing only the teeth."
        },
        {
          title: "Laser Activated Gel Application",
          description: "We apply the specialized whitening gel onto your teeth and expose it to the cool blue laser beam in 15-minute cycles."
        },
        {
          title: "Fluoride Shield Curing",
          description: "After washing off the gel, we apply an advanced remineralization paste to seal microscopic pores and eliminate sensitivity."
        }
      ]
    },
    specs: [
      { label: "Whitening Technology", value: "Cool-light Laser (Enamel Safe)" },
      { label: "Longevity / Lifespan", value: "1 to 2 Years (with basic maintenance)" },
      { label: "Shade Improvement", value: "Lifts 4 to 8 shades in one sitting" },
      { label: "Sensitivity Control", value: "99% Sensitivity-free formula" }
    ],
    faqs: [
      {
        question: "Does laser teeth whitening damage enamel?",
        answer: "No, laser whitening does not alter the mineral structure of your enamel. The hydrogen peroxide simply enters microscopic pores to break down staining organic molecules. Under professional supervision, it is perfectly safe."
      },
      {
        question: "How long do the whitening results last?",
        answer: "The brilliant results typically last between 1 to 2 years, depending on your lifestyle. Avoiding heavy smoking, black tea, coffee, and turmeric-heavy foods immediately after the procedure helps preserve the brightness much longer."
      },
      {
        question: "Is this procedure safe for sensitive teeth?",
        answer: "Yes! Our premium formula contains potassium nitrate (a built-in desensitizer) and ACP (calcium phosphate). Combined with the cool-light laser (which prevents tooth overheating), sensitivity is almost entirely eliminated."
      }
    ]
  },
  {
    id: "rct",
    name: "Pain-Free Rotary Root Canal (RCT)",
    category: "General",
    price: "₹4,000",
    duration: "Single Visit",
    description: "State-of-the-art apex locators and computerized rotary endodontics. Resolves deep pain in a single, comfortable, sterile session.",
    image: assetPath("/services/rct.png"),
    benefits: ["100% Pain-free rotary", "Save natural tooth", "Biocompatible seal"],
    iconName: "Layers",
    story: {
      patientName: "Nisha Mehta",
      age: 21,
      occupation: "University Student, Vesu",
      problem: "Nisha experienced severe, throbbing dental pain that kept her awake all night during exam week. She avoided dentists out of dental anxiety and feared painful manual scraping root canals.",
      after: "Using cordless rotary endodontics and computerized apex locators, Dr. Mansi performed a painless, single-visit RCT in just 40 minutes. Nisha was instantly pain-free, passed her exams, and got a protective Zirconia crown.",
      quote: "I was crying from fear when I walked in, but I felt absolutely nothing during the root canal. Dr. Mansi is amazingly gentle and fast!",
    },
    medicalDeepDive: {
      overview: "Rotary Root Canal Treatment is a state-of-the-art endodontic procedure designed to save a severely decayed, infected, or fractured tooth. When bacterial infection penetrates the inner pulp chamber containing nerves and vessels, the tooth must be treated. Computerized rotary instruments gently clean, debride, and reshape the micro-canals before sealing them with biocompatible materials to prevent future bacterial entry.",
      materials: "Premium Nickel-Titanium (NiTi) highly flexible rotary files, thermoplastic Gutta-Percha points, and epoxy resin root canal sealers.",
      clinicalTech: [
        "Computerized torque-controlled rotary motor",
        "Multi-frequency electronic apex locator",
        "Digital intraoral radiovisiography (RVG) x-rays"
      ],
      steps: [
        {
          title: "Micro-Anesthetic Numbing",
          description: "We apply a painless topical gel followed by localized computerized anesthesia, rendering the tooth 100% numb."
        },
        {
          title: "Access & Electronic Measurement",
          description: "We create a micro-opening and locate the root canal tips using electronic apex locators with sub-millimeter precision."
        },
        {
          title: "Flexible Rotary Debridement",
          description: "We clean out the infected pulp tissue using ultra-flexible NiTi rotary files, flushing canals with sanitizing solutions."
        },
        {
          title: "3D Hermetic Sealing",
          description: "The sterile root canals are filled with heated, biologically inert gutta-percha to form a dense, germ-free seal."
        }
      ]
    },
    specs: [
      { label: "Cleaning System", value: "Computerized Rotary (NiTi files)" },
      { label: "Procedure Duration", value: "Single Visit (approx. 45 minutes)" },
      { label: "Comfort Level", value: "100% Pain-free (Micro-Anesthesia)" },
      { label: "Next Steps Needed", value: "Core buildup & Dental crown placement" }
    ],
    faqs: [
      {
        question: "Is it really possible to do a root canal in one visit?",
        answer: "Yes, advanced rotary tools have revolutionized root canal therapy. In 90% of cases where the infection has not caused a severe active abscess, we can clean, disinfect, and seal the canals completely in a single 45-minute appointment."
      },
      {
        question: "Why do I need a crown after a root canal?",
        answer: "When a tooth undergoes a root canal, the inner blood supply is removed, making the remaining tooth structure brittle over time. A custom-fitted dental crown (like zirconia) acts as a protective shield, absorbing chewing forces and preventing fractures."
      },
      {
        question: "How long will a treated tooth last?",
        answer: "A tooth that has undergone a successful root canal and has been protected with a high-quality dental crown can easily last a lifetime with standard brushing, flossing, and regular dental checkups."
      }
    ]
  },
  {
    id: "aligners",
    name: "Invisible Clear Aligners",
    category: "Cosmetic",
    price: "Custom Quote",
    duration: "6 - 12 Months",
    description: "Virtually invisible transparent thermoplastic orthodontic shells. Custom computerized 3D smile alignment tracking scans.",
    image: assetPath("/services/aligners.png"),
    benefits: ["Removable structure", "No metal brackets", "Predictable digital path"],
    iconName: "Sparkles",
    story: {
      patientName: "Dr. Priya Sharma",
      age: 31,
      occupation: "Physician, Surat",
      problem: "Priya wanted to correct her moderate front-teeth crowding but absolutely refused to wear metal brackets and wires as a working professional dealing with patients daily.",
      after: "Using premium, crystal-clear thermoplastic aligners, Dr. Mansi aligned Priya's teeth in exactly 8 months. Priya wore them invisibly, removed them to eat comfortably, and achieved her perfect clinical smile.",
      quote: "My patients had no idea I was wearing aligners! It was comfortable, easy to maintain, and the 3D visual plan showed me exactly how my teeth would move.",
    },
    medicalDeepDive: {
      overview: "Invisible Clear Aligners represent a revolutionary leap in modern orthodontics. Instead of using visible metal brackets and tightening wires, clear aligners utilize a sequential series of custom-fabricated, medical-grade transparent thermoplastic trays. Each tray applies calibrated, gentle forces to guide specific teeth into alignment over 10-14 days.",
      materials: "Medical-grade, BPA-free transparent polyurethane thermoplastic (Zendura / premium aligner sheets). Resists cracking and offers superior elastic memory.",
      clinicalTech: [
        "Digital intraoral 3D scanning",
        "Virtual 3D treatment planning software",
        "Custom robotic thermoplastic thermoforming"
      ],
      steps: [
        {
          title: "Intraoral 3D Digital Scan",
          description: "We scan your dental arches using a high-precision digital wand, eliminating messy plaster molds entirely."
        },
        {
          title: "3D Virtual Simulation",
          description: "Using alignment software, we map the exact path of every tooth, creating a digital video preview of your teeth moving."
        },
        {
          title: "Sequential Tray Fabrication",
          description: "A complete custom kit of transparent aligner trays is robotic-fabricated. You swap them at home every 10-14 days."
        },
        {
          title: "Bi-Monthly Checkups",
          description: "We monitor your progression every 6-8 weeks to ensure teeth are tracking according to the customized digital plan."
        }
      ]
    },
    specs: [
      { label: "Material Composition", value: "BPA-free transparent medical polymer" },
      { label: "Daily Wear Time", value: "20 to 22 Hours per day" },
      { label: "Average Treatment", value: "6 to 12 Months (based on complexity)" },
      { label: "Removability", value: "100% Removable (to eat & brush)" }
    ],
    faqs: [
      {
        question: "Are clear aligners as effective as traditional braces?",
        answer: "For 90% of common orthodontic cases—including crowding, gaps, and overbites—clear aligners are exceptionally effective. Advanced software allows us to calculate forces mathematically, often yielding faster, more predictable results than traditional braces."
      },
      {
        question: "Can I eat and drink normally with aligners?",
        answer: "Yes! That is their biggest advantage. You simply remove your trays before eating or drinking hot and sugary beverages. Brush your teeth, rinse the trays, and pop them back in. There are zero dietary restrictions."
      },
      {
        question: "How do I clean my clear aligners?",
        answer: "Cleaning is easy. Gently brush your trays using a soft-bristled toothbrush and cool water or a mild antibacterial soap. Never use hot water, as it can warp the thermoplastic structure, altering its alignment force."
      }
    ]
  },
  {
    id: "scaling",
    name: "Ultrasonic Scaling & Polish",
    category: "General",
    price: "₹1,500",
    duration: "30 Minutes",
    description: "Advanced Piezoelectric scaling that eliminates hard plaque, dental calculus, and smoking stains without scraping enamel.",
    image: assetPath("/services/scaling.png"),
    benefits: ["Restores gum health", "Banishes bad breath", "Includes air polishing"],
    iconName: "Award",
    story: {
      patientName: "Rohan Vyas",
      age: 35,
      occupation: "Marketing Director, Surat",
      problem: "Rohan, an avid coffee drinker and smoker, suffered from dark tooth staining, persistent bad breath (halitosis), and swollen gums that bled every single time he brushed his teeth.",
      after: "In a quick 30-minute ultrasonic scaling and micro-air polishing session, Dr. Mansi painlessly removed all bacterial calculus and deep nicotine stains, restoring fresh breath and pink, healthy gums.",
      quote: "My teeth feel completely clean and smooth! The air polishing removed all my coffee stains instantly. The bleeding has totally stopped.",
    },
    medicalDeepDive: {
      overview: "Ultrasonic Scaling and Air Polishing is a core preventive dental therapy. Over time, bacterial plaque hardens into mineralized tartar (calculus), which cannot be brushed away at home. We utilize Piezoelectric scaling tips vibrating at high frequencies to instantly shatter tartar deposits. We follow this with air-polishing using micro-particles to erase dark surface stains from tea, coffee, and smoking.",
      materials: "Non-abrasive sodium bicarbonate and glycine-based air-polishing powders, combined with concentrated protective fluoride gel.",
      clinicalTech: [
        "Advanced high-frequency Piezoelectric ultrasonic scaler",
        "Micro-particle air polishing whitening spray",
        "Soft-tip circular polishing brushes"
      ],
      steps: [
        {
          title: "Intraoral Examination",
          description: "We inspect your teeth and gums, check for pocket depths, and identify spots with heavy plaque or staining."
        },
        {
          title: "Piezoelectric Ultrasonic Scaling",
          description: "Ultrasonic tips vibrating at 30,000 Hz safely shatter mineralized tartar. Cool water micro-bubbles flush out debris."
        },
        {
          title: "Micro-Air Polishing",
          description: "A specialized spray of fine sodium bicarbonate and warm water sweeps away coffee, tea, and nicotine stains."
        },
        {
          title: "Gum Toning & Fluoride Finish",
          description: "We polish teeth with an organic mint paste and apply a mild cooling antiseptic gel onto the gums to soothe tissue."
        }
      ]
    },
    specs: [
      { label: "Technology Used", value: "Piezoelectric Ultrasonic Scaler" },
      { label: "Stain Removal", value: "Micro-particle Air Polishing" },
      { label: "Recommended Frequency", value: "Once every 6 Months" },
      { label: "Post-op Sensitivity", value: "Zero (temporary cold sensitivity for 2 hours)" }
    ],
    faqs: [
      {
        question: "Does teeth scaling scrape away or damage enamel?",
        answer: "This is a widespread misconception. The ultrasonic scaler uses high-frequency vibrations and a gentle stream of water to break down hard tartar. The metal tip does not scrape, scratch, or thin down your healthy tooth enamel."
      },
      {
        question: "Why do my teeth feel spaced out after scaling?",
        answer: "When plaque and calculus build up between teeth, they block the natural gaps, pushing gums away. Once we remove this hard debris, you feel the clean, empty spaces that were already there. As your gums heal, they tighten and firm up."
      },
      {
        question: "How often should I get professional teeth cleaning?",
        answer: "We strongly recommend getting a professional ultrasonic scaling and polish once every six months. This prevents tartar buildup, avoids gum disease (gingivitis), and allows us to spot any minor cavities before they turn into painful root canals."
      }
    ]
  }
];

export function getServiceById(id: string): ServiceData | undefined {
  return SERVICES_DATA.find((s) => s.id === id);
}

export function getLucideIcon(iconName: "Sparkles" | "Shield" | "Award" | "Layers"): LucideIcon {
  const mapping = {
    Sparkles,
    Shield,
    Award,
    Layers,
  };
  return mapping[iconName];
}
