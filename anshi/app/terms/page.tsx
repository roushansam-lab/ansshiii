import LegalPage from "@/components/ui/LegalPage";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Terms & Conditions", `Terms for using the ${site.name} website and booking services.`, "/terms");
export default function Terms() {
  return (
    <LegalPage title="Terms & Conditions" intro={`Terms for using this website and booking with ${site.name}.`} updated="29 November 2026" sections={[
      { h: "Enquiries and bookings", p: ["Submitting an enquiry through this website does not guarantee a booking. A booking is confirmed only when the studio confirms your date, service and details with you directly."] },
      { h: "Pricing and payment", p: ["Pricing, advance payments and payment methods are agreed with you when your booking is confirmed."] },
      { h: "Changes and cancellations", p: ["Rescheduling and cancellation terms are shared with you at the time of confirmation. Please let us know as early as possible if your plans change."] },
      { h: "Skin sensitivities", p: ["Please tell us in advance about any allergies or skin sensitivities so that we can take them into account when planning your look."] },
      { h: "Website content", p: [`All photographs, text and designs on this website belong to ${site.name} or are used with permission, and may not be copied or reused without written consent.`] },
      { h: "Changes to these terms", p: ["We may update these terms from time to time. The latest version will always be published on this page."] },
    ]} />
  );
}
