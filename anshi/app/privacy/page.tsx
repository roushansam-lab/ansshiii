import LegalPage from "@/components/ui/LegalPage";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Privacy Policy", `How ${site.name} collects, uses and protects your personal information.`, "/privacy");
const contact = site.email ? `email us at ${site.email}` : "use the contact page";
export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" intro={`How ${site.name} handles your information.`} updated="29 November 2026" sections={[
      { h: "Information we collect", p: ["When you send an enquiry we collect the details you enter: your name, phone number, optional email address, the service you are interested in, your event date and location, and any notes you add.", "If you message us on WhatsApp, that conversation is also processed by WhatsApp under its own terms and privacy policy."] },
      { h: "How we use it", p: ["We use your details only to respond to your enquiry, confirm availability and plan your appointment. We do not sell your information or use it for unrelated marketing."] },
      { h: "Storage and sharing", p: ["Enquiries may be stored with our website hosting and database providers, who process data on our behalf to run this site. We share information with others only when needed to provide the service you asked for, or when required by law."] },
      { h: "Cookies", p: ["This website does not use advertising or tracking cookies."] },
      { h: "Retention", p: ["We keep enquiry details only for as long as needed to handle your enquiry and any resulting booking."] },
      { h: "Your choices", p: [`You can ask to access, correct or delete the information we hold about you at any time. To do so, ${contact}.`] },
    ]} />
  );
}
