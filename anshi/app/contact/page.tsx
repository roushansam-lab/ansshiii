import { Suspense } from "react";
import PageHero from "@/components/ui/PageHero";
import BookingForm from "@/components/sections/BookingForm";
import ContactInfo from "@/components/sections/ContactInfo";
import Accordion from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/Reveal";
import { faqs, site } from "@/config/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Contact & Booking", `Book bridal, celebrity or party makeup with ${site.name}. Send an enquiry or message us directly.`, "/contact");
export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Your moment deserves exceptional artistry." intro="Tell us about your occasion and we will respond to confirm availability." italic={[4]} />
      <section className="relative bg-main text-ink">
        <div className="wrap section grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4"><ContactInfo /></div>
          <div className="relative lg:col-span-7 lg:col-start-6"><Suspense fallback={<div className="min-h-[480px]" aria-busy />}><BookingForm /></Suspense></div>
        </div>
      </section>
      <section className="section bg-sub"><div className="wrap grid gap-12 lg:grid-cols-12"><SectionHeading eyebrow="Good to Know" title="Questions, answered." className="lg:col-span-4" /><div className="lg:col-span-7 lg:col-start-6"><Accordion items={faqs} /></div></div></section>
    </>
  );
}
