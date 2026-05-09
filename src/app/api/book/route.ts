import { sendBookingEmails, type BookingDetails } from "@/lib/email";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body: BookingDetails = await request.json();

  const required: (keyof BookingDetails)[] = ["name", "email", "phone", "service", "preferredDate", "preferredTime"];
  for (const field of required) {
    if (!body[field]?.trim()) {
      return Response.json({ error: `Missing field: ${field}` }, { status: 400 });
    }
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_APP_PASSWORD) {
    return Response.json({ error: "Email not configured on server" }, { status: 500 });
  }

  try {
    await sendBookingEmails(body);
    return Response.json({ success: true });
  } catch (err) {
    console.error("Booking email error:", err);
    return Response.json({ error: "Failed to send booking confirmation" }, { status: 500 });
  }
}
