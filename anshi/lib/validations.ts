import { z } from "zod";
export const serviceOptions = ["Bridal Makeup", "Celebrity Makeup", "Party & Occasion Makeup"] as const;
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  phone: z.string().trim().regex(/^\+?[\d][\d\s-]{7,15}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email address").optional().or(z.literal("")),
  service: z.enum(serviceOptions, { errorMap: () => ({ message: "Please choose a service" }) }),
  date: z.string().min(1, "Please choose the event date").refine((v) => v >= today(), "Event date cannot be in the past"),
  location: z.string().trim().min(2, "Please enter the event location"),
  notes: z.string().trim().max(1000, "Please keep this under 1000 characters").optional(),
  website: z.string().optional(), // honeypot: real visitors never fill this
});
export type Enquiry = z.infer<typeof enquirySchema>;
