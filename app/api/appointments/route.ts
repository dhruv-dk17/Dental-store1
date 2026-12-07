import { NextRequest, NextResponse } from "next/server";

// Fallback environment variable for the Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL || "";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, date, time, service, extra_note } = body;

    // 1. Honeypot check for spam prevention.
    // bots automatically fill all input fields. If the hidden "extra_note" field contains content, drop the request.
    if (extra_note && extra_note.trim().length > 0) {
      console.warn("Spam Bot Detected: Honeypot field filled. Rejecting request.");
      return NextResponse.json(
        { success: false, error: "Validation failed." },
        { status: 400 }
      );
    }

    // 2. Validate essential fields
    if (!name || !phone || !date || !time || !service) {
      return NextResponse.json(
        { success: false, error: "Please fill out all required fields." },
        { status: 400 }
      );
    }

    // Generate unique Tracking Reservation ID
    const appointmentId = `APT-${Date.now().toString().slice(-6)}`;
    const appointmentData = {
      id: appointmentId,
      name: name.trim(),
      phone: phone.trim(),
      email: email ? email.trim() : "N/A",
      date,
      time,
      service,
      createdAt: new Date().toISOString(),
    };

    // 3. Attempt Google Sheets Sync
    let syncedWithSheet = false;
    if (GOOGLE_SCRIPT_URL) {
      try {
        const syncResponse = await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(appointmentData),
        });
        if (syncResponse.ok) {
          syncedWithSheet = true;
        }
      } catch (err) {
        console.error("Failed to synchronize with Google Sheets Web API:", err);
      }
    }

    // 4. Generate Structured WhatsApp Contact String
    // Surat Local Clinic Contact: +91 90220 24121
    const cleanClinicPhone = "919022024121";
    const textMessage = `Hello Master Smiles Dental Art! I would like to reserve a premium dental appointment.

🦷 *Appointment Request Details:*
• *ID:* ${appointmentId}
• *Name:* ${appointmentData.name}
• *Phone:* ${appointmentData.phone}
• *Email:* ${appointmentData.email}
• *Service:* ${appointmentData.service}
• *Requested Date:* ${appointmentData.date}
• *Requested Time:* ${appointmentData.time}

Please confirm my booking slot. Thank you!`;

    const whatsappRedirectUrl = `https://wa.me/${cleanClinicPhone}?text=${encodeURIComponent(textMessage)}`;

    return NextResponse.json({
      success: true,
      appointmentId,
      whatsappLink: whatsappRedirectUrl,
      syncedWithSheet,
    });
  } catch (error) {
    console.error("Error processing appointment:", error);
    return NextResponse.json(
      { success: false, error: "An internal server error occurred." },
      { status: 500 }
    );
  }
}
