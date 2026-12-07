import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "../components/LenisProvider";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mastersmilesdentalart.com"),
  title: "Master Smiles Dental Art | Luxury Cosmetic Dentistry in Vesu, Surat",
  description:
    "Experience precision cosmetic dentistry, Swiss eMax veneers, guided dental implants, and pain-free care in Vesu, Surat led by Dr. Mansi Mehta.",
  keywords:
    "dental clinic Surat, dentist in Vesu, cosmetic dentistry Surat, dental implants Vesu, smile makeover Surat, best dentist Surat, teeth whitening Surat",
  authors: [{ name: "Master Smiles Dental Art" }],
  openGraph: {
    title: "Master Smiles Dental Art | Luxury Cosmetic Dentistry in Surat",
    description:
      "Precision cosmetic smile design, Class-B sterilization, and pain-free family dentistry in Vesu, Surat.",
    type: "website",
    locale: "en_IN",
    url: "https://mastersmilesdentalart.com",
    siteName: "Master Smiles Dental Art",
  },
  alternates: {
    canonical: "https://mastersmilesdentalart.com",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="antialiased min-h-screen flex flex-col bg-brand-cream text-brand-navy font-sans selection:bg-brand-teal/20 selection:text-brand-teal-dark">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}

