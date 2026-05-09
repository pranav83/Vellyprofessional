import nodemailer from "nodemailer";
import { COMPANY } from "@/constants/company";

export interface BookingDetails {
  name: string;
  email: string;
  phone: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
}

function createTransport() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_APP_PASSWORD,
    },
  });
}

function buildIcs(booking: BookingDetails): string {
  const uid = `${Date.now()}-${Math.random().toString(36).slice(2)}@vellypro.co.uk`;
  const now = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  // Use a fixed representative datetime (actual scheduling happens via the team)
  const summary = `Consultation with ${COMPANY.name}`;
  const description = `Service: ${booking.service}\\nPreferred time: ${booking.preferredDate} ${booking.preferredTime}\\nName: ${booking.name}\\nPhone: ${booking.phone}`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${COMPANY.name}//EN`,
    "METHOD:REQUEST",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${now}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `ORGANIZER;CN=${COMPANY.name}:mailto:${COMPANY.contact.email}`,
    `ATTENDEE;CN=${booking.name};RSVP=TRUE:mailto:${booking.email}`,
    // Day-of reminder (1 hour before)
    "BEGIN:VALARM",
    "TRIGGER:-PT1H",
    "ACTION:DISPLAY",
    `DESCRIPTION:Reminder: ${summary} in 1 hour`,
    "END:VALARM",
    // Day-before reminder
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    `DESCRIPTION:Reminder: ${summary} tomorrow`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export async function sendBookingEmails(booking: BookingDetails): Promise<void> {
  const transporter = createTransport();
  const icsContent = buildIcs(booking);

  const icsAttachment = {
    filename: "consultation.ics",
    content: icsContent,
    contentType: "text/calendar; method=REQUEST",
  };

  // Email to admin
  await transporter.sendMail({
    from: `"${COMPANY.name} Bot" <${process.env.EMAIL_USER}>`,
    to: COMPANY.contact.email,
    subject: `New Booking Request — ${booking.name} (${booking.service})`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #d91e8c, #2d1b6b); padding: 20px; border-radius: 8px 8px 0 0;">
          <h2 style="color: white; margin: 0;">New Consultation Request</h2>
        </div>
        <div style="background: #f9f9f9; padding: 24px; border-radius: 0 0 8px 8px; border: 1px solid #e0e0e0;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #666; width: 140px;"><strong>Name:</strong></td><td style="padding: 8px 0;">${booking.name}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;"><strong>Email:</strong></td><td style="padding: 8px 0;"><a href="mailto:${booking.email}">${booking.email}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #666;"><strong>Phone:</strong></td><td style="padding: 8px 0;"><a href="tel:${booking.phone}">${booking.phone}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #666;"><strong>Service:</strong></td><td style="padding: 8px 0;">${booking.service}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;"><strong>Preferred Date:</strong></td><td style="padding: 8px 0;">${booking.preferredDate}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;"><strong>Preferred Time:</strong></td><td style="padding: 8px 0;">${booking.preferredTime}</td></tr>
          </table>
          <hr style="border: 1px solid #e0e0e0; margin: 16px 0;" />
          <p style="color: #666; font-size: 13px; margin: 0;">This request was submitted via the website AI assistant. Please confirm the appointment with the client directly.</p>
        </div>
      </div>
    `,
    attachments: [icsAttachment],
  });

  // Confirmation email to client
  await transporter.sendMail({
    from: `"${COMPANY.name}" <${process.env.EMAIL_USER}>`,
    to: booking.email,
    subject: `Your Consultation Request — ${COMPANY.name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #d91e8c, #2d1b6b); padding: 20px; border-radius: 8px 8px 0 0;">
          <h2 style="color: white; margin: 0;">Consultation Request Received</h2>
        </div>
        <div style="background: #f9f9f9; padding: 24px; border-radius: 0 0 8px 8px; border: 1px solid #e0e0e0;">
          <p style="color: #333;">Hi <strong>${booking.name}</strong>,</p>
          <p style="color: #333;">Thank you for getting in touch! We've received your consultation request and our team will confirm the appointment details with you shortly.</p>
          <div style="background: white; border: 1px solid #e0e0e0; border-radius: 6px; padding: 16px; margin: 16px 0;">
            <p style="margin: 0 0 8px; color: #666; font-size: 14px;"><strong>Your request summary:</strong></p>
            <p style="margin: 4px 0; color: #333; font-size: 14px;">Service: <strong>${booking.service}</strong></p>
            <p style="margin: 4px 0; color: #333; font-size: 14px;">Preferred: <strong>${booking.preferredDate}, ${booking.preferredTime}</strong></p>
          </div>
          <p style="color: #333;">We'll be in touch within <strong>1 business day</strong>. You can also reach us directly:</p>
          <ul style="color: #333;">
            <li>Phone: <a href="tel:${COMPANY.contact.phone}">${COMPANY.contact.phoneFormatted}</a></li>
            <li>Email: <a href="mailto:${COMPANY.contact.email}">${COMPANY.contact.email}</a></li>
            <li>WhatsApp: <a href="${COMPANY.contact.whatsapp}">Click to chat</a></li>
          </ul>
          <p style="color: #333;">The calendar attachment above will add a reminder to your calendar automatically.</p>
          <p style="color: #333;">Warm regards,<br/><strong>The ${COMPANY.shortName} Team</strong></p>
        </div>
      </div>
    `,
    attachments: [icsAttachment],
  });
}
