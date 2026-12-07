# Technical Requirements Document (TRD)
## Project Name: Master Smiles Dental Art — Premium Dental Clinic Website
**Version:** 1.0  
**Date:** May 18, 2026  
**Status:** Draft  
**Author:** AI Pair Programmer (Antigravity)  

---

## 1. Technical Stack Overview

The website is engineered to be a highly performant, responsive, SEO-optimized, and secure server-rendered application. The primary technical components are:

*   **Frontend Framework:** Next.js 15+ (App Router). Ensures server-side rendering (SSR), optimized static site generation (SSG) for fast performance, dynamic page imports, and streamlined API routing.
*   **Styling Engine:** Tailwind CSS. Facilitates a responsive utility-first grid system coupled with clean variable extension for brand-accurate styling.
*   **Animation System:** Framer Motion. Powering micro-animations, slide-overs, and smooth interactive comparisons.
*   **Aesthetic Library:** Iconsax & Google Fonts integration (`Montserrat` & `Inter`).
*   **Database/Storage Layer:** Google Sheets. Operating as a lightweight CRM to hold appointment details.
*   **Middleware/Backend logic:** Next.js Serverless API routes acting as the validation layer, relaying processed inputs to Google Apps Script.
*   **Hosting Infrastructure:** Vercel. Providing seamless edge scaling, instant deployments, and integrated security headers.

---

## 2. System Architecture & Data Flow

The architecture operates in a modern serverless model, preventing high overhead while maintaining real-time updates and notifications:

```
[Patient Browser (Client)]
        |
        |  1. Submits Appointment Form
        v
[Next.js Serverless API Route (/api/appointments)]
        |
        |  2. Performs input validation & honeypot spam-checks
        v
[Google Apps Script Endpoint (Web App URL)]
        |
        |  3. Records row in "appointments_master_smiles" Google Sheet
        v
[Next.js Serverless API Route (/api/appointments)]
        |
        |  4. Returns success status and pre-assembled WhatsApp string
        v
[Patient Browser (Client)]
        |
        |  5. Displays visual success screen & triggers client-side window open:
        +---> Redirects to: https://wa.me/919022024121?text=Hello%20Master%20Smiles...
```

---

## 3. Database Schema: Google Sheets Architecture

The database sheets operate on a target spreadsheet titled `appointments_master_smiles`.

### 3.1 Sheet Structure
The sheet must be configured with the following columns:

| Col ID | Header Name | Data Type | Validation Rules / Format Example |
| :--- | :--- | :--- | :--- |
| **A** | `id` | String (UUID) | `APT-` followed by 6 random alphanumeric characters (e.g. `APT-7A9B2C`) |
| **B** | `created_at` | DateTime (ISO) | `YYYY-MM-DD HH:mm:ss` (e.g. `2026-05-18 15:30:00`) |
| **C** | `patient_name` | String | Max 100 characters. Trimmed. |
| **D** | `phone` | String | Exactly 10 digits prefixed with active country code (e.g. `+919876543210`) |
| **E** | `email` | String | Standard email format regex or `N/A` if empty |
| **F** | `treatment` | String | Exact match of allowed treatment enum |
| **G** | `appointment_date`| Date | `YYYY-MM-DD`. Must be future. |
| **H** | `appointment_time`| String | Preferred slot selector (e.g. `10:00 AM - 01:00 PM`) |
| **I** | `message` | String | Sanitized text area content. Max 500 characters. |
| **J** | `status` | String | Allowed: `pending` \| `confirmed` \| `completed` \| `cancelled` |
| **K** | `source` | String | Allowed: `website` \| `whatsapp` |
| **L** | `notes` | String | Open text field reserved for clinic administration notes |

---

## 4. Backend API & Google Apps Script Specs

### 4.1 Google Apps Script Web App Code
Deploy the following code as a Web App in the Google Spreadsheet Scripts editor:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("appointments_master_smiles");
  if (!sheet) {
    // Create sheet if missing
    sheet = SpreadsheetApp.getActiveSpreadsheet().insertSheet("appointments_master_smiles");
    var headers = ["id", "created_at", "patient_name", "phone", "email", "treatment", "appointment_date", "appointment_time", "message", "status", "source", "notes"];
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#0F9F90").setFontColor("#FFFFFF");
  }

  try {
    var data = JSON.parse(e.postData.contents);
    
    // Server-side validation
    if (!data.patient_name || !data.phone || !data.treatment || !data.appointment_date || !data.appointment_time) {
      return ContentService.createTextOutput(JSON.stringify({
        "status": "error",
        "message": "Required fields are missing."
      })).setMimeType(ContentService.MimeType.JSON);
    }

    var rowId = "APT-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    var timestamp = Utilities.formatDate(new Date(), "GMT+5:30", "yyyy-MM-dd HH:mm:ss");

    var newRow = [
      rowId,
      timestamp,
      data.patient_name.toString().trim(),
      data.phone.toString().trim(),
      data.email ? data.email.toString().trim() : "N/A",
      data.treatment.toString().trim(),
      data.appointment_date.toString().trim(),
      data.appointment_time.toString().trim(),
      data.message ? data.message.toString().trim() : "",
      "pending",
      data.source || "website",
      ""
    ];

    sheet.appendRow(newRow);

    return ContentService.createTextOutput(JSON.stringify({
      "status": "success",
      "id": rowId,
      "message": "Appointment logged successfully."
    })).setMimeType(ContentService.MimeType.JSON);

  } catch(error) {
    return ContentService.createTextOutput(JSON.stringify({
      "status": "error",
      "message": error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

### 4.2 Next.js API Route Integration (`/app/api/appointments/route.ts`)
To shield the Google Script URL and prevent client-side CORS issues, requests are handled via Next.js serverless functions:

```typescript
import { NextResponse } from 'next/server';

const APPS_SCRIPT_URL = process.env.GOOGLE_APPS_SCRIPT_URL;

// Form Validation Regex
const PHONE_REGEX = /^[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { patient_name, phone, email, treatment, appointment_date, appointment_time, message, honeypot } = body;

    // 1. Honeypot Spam Prevention Check
    if (honeypot && honeypot.length > 0) {
      return NextResponse.json({ status: 'error', message: 'Spam detected.' }, { status: 400 });
    }

    // 2. Structural Field Validation
    if (!patient_name || !phone || !treatment || !appointment_date || !appointment_time) {
      return NextResponse.json({ status: 'error', message: 'Missing required parameters.' }, { status: 400 });
    }

    // Validate phone structure (Indian mobile standards)
    if (!PHONE_REGEX.test(phone)) {
      return NextResponse.json({ status: 'error', message: 'Invalid Indian phone format.' }, { status: 400 });
    }

    // Validate email structure if provided
    if (email && email.length > 0 && !EMAIL_REGEX.test(email)) {
      return NextResponse.json({ status: 'error', message: 'Invalid email address.' }, { status: 400 });
    }

    // 3. Relay payload to Google Apps Script Web App
    if (!APPS_SCRIPT_URL) {
      throw new Error("Missing Google Apps Script configuration env variable.");
    }

    const payload = {
      patient_name,
      phone: `+91${phone}`,
      email: email || 'N/A',
      treatment,
      appointment_date,
      appointment_time,
      message,
      source: 'website'
    };

    const response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Failed reporting to spreadsheet. Status code: ${response.status}`);
    }

    const resData = await response.json();
    if (resData.status === 'error') {
      return NextResponse.json({ status: 'error', message: resData.message }, { status: 500 });
    }

    // 4. Pre-assemble WhatsApp redirect URI
    const prefilledText = `Hello Master Smiles Dental Art, my name is ${encodeURIComponent(patient_name)}. I've requested a ${encodeURIComponent(treatment)} appointment on ${appointment_date} (${appointment_time}) through the clinic website. Please confirm my slot. Reference: ${resData.id}.`;
    const whatsappUrl = `https://wa.me/919022024121?text=${prefilledText}`;

    return NextResponse.json({
      status: 'success',
      appointmentId: resData.id,
      whatsappUrl: whatsappUrl
    }, { status: 200 });

  } catch (error: any) {
    return NextResponse.json({
      status: 'error',
      message: error.message || 'Internal Server Error'
    }, { status: 500 });
  }
}
```

---

## 5. Frontend UI/UX Technical Specs

### 5.1 Next.js App Structure Recommendation
```
d:/dental store/
├── app/
│   ├── layout.tsx                # Context providers, Global layout & fonts
│   ├── page.tsx                  # Home Page component
│   ├── about/                    # About & Doctor profile page
│   ├── treatments/               # Treatments listing & detail views
│   ├── gallery/                  # Slide-comparison smile gallery
│   ├── emergency/                # High-conversion Emergency page
│   └── api/
│       └── appointments/
│           └── route.ts          # Serverless route handling database logs
├── components/
│   ├── ui/
│   │   ├── button.tsx            # Premium customizable styled buttons
│   │   ├── form-input.tsx        # Styled forms inputs with feedback
│   │   └── before-after-slider.tsx # Comparison slider component
│   ├── layout/
│   │   ├── header.tsx            # Sticky desktop & drawer mobile navbar
│   │   ├── footer.tsx            # Info footer containing contact mappings
│   │   └── mobile-cta-dock.tsx   # Persistent mobile conversion actions
│   └── home/
│       ├── hero.tsx
│       ├── services-grid.tsx
│       ├── doctor-profile.tsx
│       └── reviews-carousel.tsx
├── public/                       # Favicons, WebP assets & local JSON files
└── tailwind.config.ts            # Custom design tokens configuration
```

### 5.2 Interactive "Before-After" Component
Built to allow high-fidelity image comparisons without importing heavy dependencies:

```typescript
'use client';

import React, { useState, useRef } from 'react';

interface BeforeAfterProps {
  beforeImg: string;
  afterImg: string;
  categoryLabel?: string;
}

export function BeforeAfterSlider({ beforeImg, afterImg, categoryLabel }: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) { // Left-click drag
      handleMove(e.clientX);
    }
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      className="relative w-full h-[320px] md:h-[450px] overflow-hidden rounded-2xl select-none cursor-ew-resize border border-gray-100 shadow-md"
    >
      {/* After Image (Background) */}
      <img src={afterImg} alt="After treatment" className="absolute top-0 left-0 w-full h-full object-cover" />
      <div className="absolute bottom-4 right-4 bg-emerald-600 text-white font-semibold text-xs px-3 py-1.5 rounded-md uppercase tracking-wider shadow">After</div>

      {/* Before Image (Clip Path Overlay) */}
      <div 
        className="absolute top-0 left-0 h-full w-full overflow-hidden transition-all duration-75"
        style={ { clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` } }
      >
        <img src={beforeImg} alt="Before treatment" className="absolute top-0 left-0 w-full h-full object-cover" />
        <div className="absolute bottom-4 left-4 bg-gray-900 text-white font-semibold text-xs px-3 py-1.5 rounded-md uppercase tracking-wider shadow">Before</div>
      </div>

      {/* Slide Handle Divider Bar */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize"
        style={ { left: `${sliderPosition}%`, transform: 'translateX(-50%)' } }
      >
        {/* Handle circle */}
        <div className="absolute top-1/2 left-1/2 w-8 h-8 -translate-x-1/2 -translate-y-1/2 bg-white border-2 border-[#0F9F90] rounded-full shadow-lg flex items-center justify-center">
          <span className="text-[#0F9F90] text-[10px] font-black select-none">↔</span>
        </div>
      </div>

      {categoryLabel && (
        <span className="absolute top-4 left-4 bg-[#0B1E36]/90 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {categoryLabel}
        </span>
      )}
    </div>
  );
}
```

---

## 6. Technical SEO & Rich Structured Snippets (JSON-LD)

To establish local Surat prominence, precise JSON-LD scripts are injected into the SSR HTML templates.

### 6.1 Dentist LocalBusiness Schema (Home page injection)
```json
{
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Master Smiles Dental Art",
  "image": "https://mastersmilesdentalart.com/assets/logo.png",
  "@id": "https://mastersmilesdentalart.com/#dentist",
  "url": "https://mastersmilesdentalart.com",
  "telephone": "+919022024121",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "206, Cannon Street 1, opposite Agam Arcade, Opposite Jolly Residency, Vesu",
    "addressLocality": "Surat",
    "addressRegion": "Gujarat",
    "postalCode": "395007",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 21.139414,
    "longitude": 72.776685
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "10:00",
      "closes": "20:00"
    }
  ],
  "sameAs": [
    "https://www.instagram.com/mastersmilesdentalart"
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5.0",
    "reviewCount": "58"
  }
}
```

---

## 7. Security Architecture & Controls

Although the website runs serverless, standard web application security boundaries must be maintained:

*   **Rate Limiting:** Protect `/api/appointments` route from form spamming by injecting standard Upstash Redis rate-limiters or edge-level request limits. Max 3 submissions per IP address every 30 minutes.
*   **Honeypot Protection:** An invisible text field (`honeypot`) included in the form structure. If filled, the request is immediately dropped before contacting Apps Script or generating a WhatsApp string, safely logging a dummy success or error.
*   **Data Validation and Sanitization:** Strip any script injection inputs on fields `patient_name`, `phone`, `email`, and `message` prior to processing.
*   **CORS Policies:** Block foreign API requests targeting `/api/appointments` from unauthorized hosts. Only local frontend fetch commands are accepted.
*   **Content Security Policy (CSP):** Serve custom CSP headers restricting unauthorized remote execution targets.

---

## 8. Deployment Strategy & Staging Checklist

The site will be hosted on **Vercel** to provide sub-second global responses:

### 8.1 Required Production Environment Variables
Set the following keys in your Vercel Project Settings Panel:
*   `GOOGLE_APPS_SCRIPT_URL`: The full URL returned from deploying your Apps Script Web App (e.g. `https://script.google.com/macros/s/.../exec`).
*   `NEXT_PUBLIC_CLINIC_PHONE`: The target phone number with country code (e.g. `919022024121`).

### 8.2 Build and Staging Verification Steps
1.  Run `npm run build` to verify standard SSR compilations and identify code typos.
2.  Deploy to a Vercel staging preview branch.
3.  Execute a test form booking using dummy data, verifying that:
    *   The entry is appended to the correct column fields on the Google Sheet.
    *   The browser successfully pops or redirects to a valid WhatsApp window with encoded parameters.
4.  Confirm mobile viewport performance using Chrome Device Emulators.
