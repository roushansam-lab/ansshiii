import { site } from "@/config/site";
import type { Enquiry } from "./validations";
export const waEnabled = site.whatsappNumber.replace(/\D/g, "").length >= 8;
/** Returns null when no number is configured: never invents one. */
export function whatsappUrl(message: string): string | null {
  return waEnabled ? `https://wa.me/${site.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(message)}` : null;
}
export function enquiryMessage(e: Enquiry) {
  return [`Hello ${site.name}, I would like to enquire about a booking.`, "", `Name: ${e.name}`, `Phone: ${e.phone}`, e.email ? `Email: ${e.email}` : "", `Service: ${e.service}`, `Event date: ${e.date}`, `Location: ${e.location}`, e.notes ? `Notes: ${e.notes}` : ""].filter((l, i) => l !== "" || i === 1).join("\n");
}
export const generalMessage = `Hello ${site.name}, I would like to know more about your makeup services.`;
